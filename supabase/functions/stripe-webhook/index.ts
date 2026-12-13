// Recebe os avisos do Stripe (pagamento feito, renovação, falha, cancelamento) e atualiza o perfil da conta.
// Não confia no conteúdo do aviso: volta a ler a subscrição no Stripe, para o estado gravado ser sempre o mais recente.
// Esta função não exige sessão (verify_jwt: false); a segurança vem da assinatura do Stripe.
import { createClient } from "npm:@supabase/supabase-js@2";
import { stripe, StripeError, syncSubscription, verifySignature } from "../_shared/stripe.ts";

const ok = (b: unknown = { received: true }, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return ok({ error: "method" }, 405);
  const secret = Deno.env.get("STRIPE_WEBHOOK_SECRET") || "";
  if (!secret) { console.error("STRIPE_WEBHOOK_SECRET is not set"); return ok({ error: "not_configured" }, 500); }
  const payload = await req.text();
  const valid = await verifySignature(payload, req.headers.get("stripe-signature") || "", secret);
  if (!valid) return ok({ error: "bad_signature" }, 400);

  // deno-lint-ignore no-explicit-any
  let event: any;
  try { event = JSON.parse(payload); } catch { return ok({ error: "bad_json" }, 400); }
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const obj = event?.data?.object || {};

  try {
    let subId: string | null = null;
    let userId: string | null = null;
    let customer: string | null = null;

    if (event.type === "checkout.session.completed") {
      if (obj.mode !== "subscription") return ok();
      subId = obj.subscription;
      userId = obj.client_reference_id;
      customer = obj.customer;
      // garante a ligação conta ↔ cliente Stripe
      if (userId && customer) {
        await admin.from("billing_customers").upsert({ user_id: userId, stripe_customer_id: customer }, { onConflict: "user_id", ignoreDuplicates: true });
      }
    } else if (event.type.startsWith("customer.subscription.")) {
      subId = obj.id;
      customer = obj.customer;
      userId = obj.metadata?.user_id || null;
    } else if (event.type === "invoice.paid" || event.type === "invoice.payment_failed") {
      subId = obj.subscription;
      customer = obj.customer;
    } else {
      return ok(); // outros avisos não interessam
    }
    if (!subId) return ok();

    if (!userId && customer) {
      const { data } = await admin.from("billing_customers").select("user_id").eq("stripe_customer_id", customer).maybeSingle();
      userId = data?.user_id ?? null;
    }
    if (!userId) { console.warn("webhook: no account for", event.type, subId); return ok(); }
    // a conta pode ter sido apagada entretanto
    const { data: exists } = await admin.from("profiles").select("id").eq("id", userId).maybeSingle();
    if (!exists) return ok();

    const sub = await stripe("GET", `/subscriptions/${subId}`);
    await syncSubscription(admin, userId, sub);
    return ok();
  } catch (e) {
    console.error("webhook", event?.type, e);
    // 500 faz o Stripe tentar de novo mais tarde
    return ok({ error: e instanceof StripeError ? "stripe_error" : "failed" }, 500);
  }
});

// Apaga a conta da própria utilizadora e todos os dados dela (as tabelas apagam em cascata).
import { createClient } from "npm:@supabase/supabase-js@2";
import { stripe, StripeError } from "../_shared/stripe.ts";

const ORIGINS = ["https://www.nuvifit.app", "https://nuvifit.app", "https://nuvifit.vercel.app", "https://www.nevufit.com", "https://nevufit.com"];
const cors = (req: Request) => {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
};
const json = (req: Request, b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json(req, { error: "unauthorized" }, 401);
  const url = Deno.env.get("SUPABASE_URL")!;
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data?.user) return json(req, { error: "unauthorized" }, 401);
  // Primeiro cancela a subscrição no Stripe, para não voltar a ser cobrada depois de apagar a conta.
  const { data: bill } = await admin.from("billing_customers").select("stripe_subscription_id").eq("user_id", data.user.id).maybeSingle();
  if (bill?.stripe_subscription_id) {
    try {
      await stripe("DELETE", `/subscriptions/${bill.stripe_subscription_id}`);
    } catch (e) {
      // já cancelada no Stripe: pode seguir; qualquer outro erro trava a eliminação
      if (!(e instanceof StripeError && e.status === 404) && !(e instanceof StripeError && /canceled/i.test(e.message))) {
        console.error("cancel subscription failed:", e);
        return json(req, { error: "billing_cancel_failed" }, 502);
      }
    }
  }
  const { error: delErr } = await admin.auth.admin.deleteUser(data.user.id);
  if (delErr) {
    console.error("deleteUser failed:", delErr);
    return json(req, { error: "delete_failed" }, 500);
  }
  return json(req, { ok: true });
});

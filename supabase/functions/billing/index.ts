// Pagamentos com Stripe, pedidos pela app (com a sessão da utilizadora).
// Ações: checkout, portal, pause, resume, half, switch_annual, cancel.
import { createClient } from "npm:@supabase/supabase-js@2";
import {
  annualOffer, BILLING_FIELDS, ensureCoupon, ensureHalfCoupon, ensurePrice, ensureRefCoupon, isTestMode,
  PRICES, stripe, StripeError, syncSubscription, COUPON_HALF,
} from "../_shared/stripe.ts";

const ORIGINS = ["https://www.nuvifit.app", "https://nuvifit.app", "https://nuvifit.vercel.app", "https://www.nevufit.com", "https://nevufit.com"];
// Em modo de teste do Stripe também aceita a app a correr no computador.
const allowed = (o: string) => ORIGINS.includes(o) || (isTestMode() && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o));
const cors = (req: Request) => {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": allowed(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
};
const json = (req: Request, b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

const addMonthsUnix = (months: number) => {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  return Math.floor(d.getTime() / 1000);
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json(req, { error: "unauthorized" }, 401);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: auth, error: authErr } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (authErr || !user) return json(req, { error: "unauthorized" }, 401);

  const body = await req.json().catch(() => ({}));
  const action = String(body?.action || "");
  const origin = req.headers.get("origin") || "";
  const back = allowed(origin) ? origin : "https://www.nevufit.com";

  try {
    const { data: bill } = await admin.from("billing_customers").select("*").eq("user_id", user.id).maybeSingle();

    if (action === "checkout") {
      const { data: prof } = await admin.from("profiles").select("subscription,referred_by,lang").eq("id", user.id).maybeSingle();
      // já tem uma subscrição em curso: não cria outra
      if (bill?.stripe_subscription_id) {
        const cur = await stripe("GET", `/subscriptions/${bill.stripe_subscription_id}`);
        if (!["canceled", "incomplete_expired", "unpaid"].includes(cur.status)) return json(req, { error: "already_subscribed" }, 409);
      }
      if (prof?.subscription === "gift") return json(req, { error: "has_gift" }, 409);

      let customer = bill?.stripe_customer_id as string | undefined;
      if (!customer) {
        customer = (await stripe("POST", "/customers", { email: user.email, metadata: { user_id: user.id } }, `customer_${user.id}`)).id;
        const { error } = await admin.from("billing_customers").upsert({ user_id: user.id, stripe_customer_id: customer }, { onConflict: "user_id" });
        if (error) throw new Error("billing_customers insert failed: " + error.message);
      }

      const plan = body?.plan === "mensal" ? "mensal" : "anual";
      const first = !bill?.had_subscription;
      let price: string, promo: string | null = null, coupon: string | null = null;
      if (plan === "anual") {
        const o = annualOffer();
        price = await ensurePrice(o.price);
        promo = o.promo;
        if (o.coupon) coupon = await ensureCoupon(o.coupon.id, { amount_off: o.coupon.amount_off, currency: "eur", duration: "once", name: o.coupon.name });
      } else {
        price = await ensurePrice(PRICES.mensal);
        if (first && prof?.referred_by) { coupon = await ensureRefCoupon(); promo = "convite"; }
      }
      const lang = body?.lang === "en" || prof?.lang === "en" ? "en" : "pt";
      const session = await stripe("POST", "/checkout/sessions", {
        mode: "subscription",
        customer,
        client_reference_id: user.id,
        line_items: [{ price, quantity: 1 }],
        subscription_data: {
          metadata: { user_id: user.id, promo: promo ?? "" },
          // 7 dias grátis no anual, só na primeira subscrição
          trial_period_days: plan === "anual" && first ? 7 : undefined,
        },
        discounts: coupon ? [{ coupon }] : undefined,
        allow_promotion_codes: coupon ? undefined : true,
        locale: lang,
        success_url: `${back}/?checkout=success`,
        cancel_url: `${back}/?checkout=cancel`,
      });
      return json(req, { url: session.url });
    }

    if (!bill?.stripe_customer_id) return json(req, { error: "no_customer" }, 404);

    if (action === "portal") {
      try {
        const s = await stripe("POST", "/billing_portal/sessions", { customer: bill.stripe_customer_id, return_url: `${back}/`, locale: body?.lang === "en" ? "en" : "pt" });
        return json(req, { url: s.url });
      } catch (e) {
        if (e instanceof StripeError && e.status === 400) return json(req, { error: "portal_not_configured" }, 503);
        throw e;
      }
    }

    // as restantes ações mexem na subscrição atual
    if (!bill.stripe_subscription_id) return json(req, { error: "no_subscription" }, 404);
    const subId = bill.stripe_subscription_id;
    const sub = await stripe("GET", `/subscriptions/${subId}`);
    const plan = sub.items?.data?.[0]?.price?.recurring?.interval === "year" ? "anual" : "mensal";
    let updated;

    if (action === "pause") {
      if (sub.status !== "active" || sub.pause_collection) return json(req, { error: "cannot_pause" }, 409);
      const months = Math.min(3, Math.max(1, Number(body?.months) || 1));
      updated = await stripe("POST", `/subscriptions/${subId}`, { pause_collection: { behavior: "void", resumes_at: addMonthsUnix(months) } });
    } else if (action === "resume") {
      updated = await stripe("POST", `/subscriptions/${subId}`, { pause_collection: sub.pause_collection ? null : undefined, cancel_at_period_end: false });
    } else if (action === "half") {
      if (plan !== "mensal" || sub.status !== "active" || bill.half_used) return json(req, { error: "cannot_half" }, 409);
      updated = await stripe("POST", `/subscriptions/${subId}`, { coupon: await ensureHalfCoupon(), cancel_at_period_end: false });
      await admin.from("billing_customers").update({ half_used: true }).eq("user_id", user.id);
    } else if (action === "switch_annual") {
      if (plan !== "mensal") return json(req, { error: "already_annual" }, 409);
      if (sub.status !== "active" || sub.pause_collection) return json(req, { error: "cannot_switch" }, 409);
      const o = annualOffer();
      const coupon = o.coupon ? await ensureCoupon(o.coupon.id, { amount_off: o.coupon.amount_off, currency: "eur", duration: "once", name: o.coupon.name }) : undefined;
      // o desconto de metade do preço é só para o mensal
      if (!coupon && sub.discount?.coupon?.id === COUPON_HALF) await stripe("DELETE", `/subscriptions/${subId}/discount`);
      updated = await stripe("POST", `/subscriptions/${subId}`, {
        items: [{ id: sub.items.data[0].id, price: await ensurePrice(o.price) }],
        proration_behavior: "always_invoice", // cobra já o anual, descontando o que falta do mês pago
        billing_cycle_anchor: "now",
        coupon,
        cancel_at_period_end: false,
        metadata: { promo: o.promo ?? "" },
      });
    } else if (action === "cancel") {
      // continua Premium até ao fim do período já pago (ou do teste grátis) e não volta a ser cobrada
      updated = await stripe("POST", `/subscriptions/${subId}`, { cancel_at_period_end: true });
    } else {
      return json(req, { error: "unknown_action" }, 400);
    }

    await syncSubscription(admin, user.id, updated);
    const { data: p } = await admin.from("profiles").select(BILLING_FIELDS).eq("id", user.id).maybeSingle();
    return json(req, { ok: true, profile: p });
  } catch (e) {
    console.error("billing", action, e);
    if (e instanceof StripeError && e.code === "not_configured") return json(req, { error: "not_configured" }, 503);
    return json(req, { error: "stripe_error" }, 502);
  }
});

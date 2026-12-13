// Código partilhado pelas funções de pagamento (billing e stripe-webhook).
// Fala com a API do Stripe diretamente (sem SDK) e com uma versão de API fixa, para o formato das respostas nunca mudar sem aviso.
import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

const API = "https://api.stripe.com/v1";
const VERSION = "2024-06-20";

export const stripeKey = () => Deno.env.get("STRIPE_SECRET_KEY") || "";
export const isTestMode = () => /^(sk|rk)_test_/.test(stripeKey());

export class StripeError extends Error {
  code: string | undefined;
  status: number;
  constructor(message: string, code: string | undefined, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

// Codifica objetos como o Stripe espera: a[b][0][c]=valor. null passa a "" (apaga o campo no Stripe).
function encode(obj: Record<string, unknown>, prefix = "", out: string[] = []): string[] {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v === null) out.push(`${encodeURIComponent(key)}=`);
    else if (Array.isArray(v)) v.forEach((x, i) => {
      if (x !== null && typeof x === "object") encode(x as Record<string, unknown>, `${key}[${i}]`, out);
      else out.push(`${encodeURIComponent(`${key}[${i}]`)}=${encodeURIComponent(String(x))}`);
    });
    else if (typeof v === "object") encode(v as Record<string, unknown>, key, out);
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  }
  return out;
}

// deno-lint-ignore no-explicit-any
export async function stripe(method: "GET" | "POST" | "DELETE", path: string, params?: Record<string, unknown>, idempotencyKey?: string): Promise<any> {
  const key = stripeKey();
  if (!key) throw new StripeError("STRIPE_SECRET_KEY is not set", "not_configured", 500);
  const qs = params ? encode(params).join("&") : "";
  const headers: Record<string, string> = { Authorization: `Bearer ${key}`, "Stripe-Version": VERSION };
  if (method !== "GET") headers["Content-Type"] = "application/x-www-form-urlencoded";
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  const url = API + path + (method === "GET" && qs ? `?${qs}` : "");
  const r = await fetch(url, { method, headers, body: method === "GET" ? undefined : qs });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new StripeError(j?.error?.message || `Stripe ${r.status}`, j?.error?.code, r.status);
  return j;
}

// Verifica a assinatura do webhook (cabeçalho Stripe-Signature), com tolerância de 5 minutos.
export async function verifySignature(payload: string, header: string, secret: string, toleranceSec = 300): Promise<boolean> {
  let t = "";
  const v1: string[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=", 2);
    if (k === "t") t = v;
    else if (k === "v1" && v) v1.push(v);
  }
  if (!t || !v1.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${t}.${payload}`)));
  const expected = Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
  return v1.some((sig) => {
    if (sig.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
  });
}

// ---------- Preços e ofertas (iguais aos da app: src/app.js, PRICE / FOUNDER / SEASONS) ----------

const PRODUCT_ID = "nevufit_premium";
type PriceDef = { key: string; amount: number; interval: "month" | "year"; nickname: string };
export const PRICES: Record<"mensal" | "anual" | "fundadora", PriceDef> = {
  mensal: { key: "nevufit_mensal", amount: 599, interval: "month", nickname: "Mensal" },
  anual: { key: "nevufit_anual", amount: 4499, interval: "year", nickname: "Anual" },
  fundadora: { key: "nevufit_anual_fundadora", amount: 1999, interval: "year", nickname: "Anual · preço de fundadora" },
};
const FOUNDER_UNTIL = "2027-06-30";
const SEASONS = [
  { id: "anonovo", name: "Promoção de Ano Novo", from: "01-01", to: "01-31", off: 0.35 },
  { id: "verao", name: "Operação verão", from: "04-01", to: "05-31", off: 0.35 },
];
export const COUPON_REF = "nevufit_ref22";   // convite de uma amiga: -22% no 1.º mês do mensal
export const COUPON_HALF = "nevufit_half3";  // antes de cancelar: 3 meses a metade do preço

// Data de hoje em Lisboa (AAAA-MM-DD), como a app vê o dia.
export const lisbonDate = (d: Date = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "Europe/Lisbon" });
export const unixToDate = (s: number | null | undefined) => (s ? lisbonDate(new Date(s * 1000)) : null);

export type AnnualOffer = { price: PriceDef; promo: string | null; coupon?: { id: string; amount_off: number; name: string } };
export function annualOffer(today = lisbonDate()): AnnualOffer {
  if (today <= FOUNDER_UNTIL) return { price: PRICES.fundadora, promo: "fundadora" };
  const md = today.slice(5);
  for (const s of SEASONS) {
    if (md >= s.from && md <= s.to) {
      const cents = Math.floor((PRICES.anual.amount / 100) * (1 - s.off)) * 100 + 99; // ex.: 29,99 €
      return { price: PRICES.anual, promo: s.id, coupon: { id: `nevufit_${s.id}_${today.slice(0, 4)}`, amount_off: PRICES.anual.amount - cents, name: s.name } };
    }
  }
  return { price: PRICES.anual, promo: null };
}

// Cria o produto, os preços e os cupões no Stripe na primeira vez que são precisos. Depois só os lê.
const priceCache = new Map<string, string>();
export async function ensurePrice(def: PriceDef): Promise<string> {
  const cached = priceCache.get(def.key);
  if (cached) return cached;
  const find = async () => (await stripe("GET", "/prices", { lookup_keys: [def.key], active: true, limit: 1 })).data?.[0]?.id as string | undefined;
  let id = await find();
  if (!id) {
    try { await stripe("POST", "/products", { id: PRODUCT_ID, name: "nevufit Premium" }); }
    catch (e) { if (!(e instanceof StripeError && e.code === "resource_already_exists")) throw e; }
    try {
      id = (await stripe("POST", "/prices", {
        product: PRODUCT_ID, currency: "eur", unit_amount: def.amount, recurring: { interval: def.interval },
        lookup_key: def.key, nickname: def.nickname, tax_behavior: "inclusive",
      }, `price_${def.key}_${def.amount}`)).id;
    } catch (e) {
      id = await find(); // outro pedido criou-o ao mesmo tempo
      if (!id) throw e;
    }
  }
  priceCache.set(def.key, id!);
  return id!;
}

export async function ensureCoupon(id: string, params: Record<string, unknown>): Promise<string> {
  try { await stripe("GET", `/coupons/${id}`); return id; }
  catch (e) { if (!(e instanceof StripeError && e.status === 404)) throw e; }
  try { await stripe("POST", "/coupons", { id, ...params }); }
  catch (e) { if (!(e instanceof StripeError && e.code === "resource_already_exists")) throw e; }
  return id;
}
export const ensureRefCoupon = () => ensureCoupon(COUPON_REF, { percent_off: 22, duration: "once", name: "Convite de uma amiga (-22%)" });
export const ensureHalfCoupon = () => ensureCoupon(COUPON_HALF, { percent_off: 50, duration: "repeating", duration_in_months: 3, name: "3 meses a metade do preço" });

// ---------- Estado da subscrição no perfil ----------

export const BILLING_FIELDS = "subscription,billing_plan,trial_ends_on,sub_until,pause_until,sub_promo,price_eur,half_until,cancel_at";

// Copia o estado de uma subscrição do Stripe para o perfil da conta. Devolve os campos gravados (ou null se não mudou nada).
// deno-lint-ignore no-explicit-any
export async function syncSubscription(admin: SupabaseClient, userId: string, sub: any): Promise<Record<string, unknown> | null> {
  const { data: bill } = await admin.from("billing_customers").select("stripe_subscription_id").eq("user_id", userId).maybeSingle();
  // pagamento ainda por concluir: não mexe em nada
  if (sub.status === "incomplete") return null;
  const ended = ["canceled", "incomplete_expired", "unpaid"].includes(sub.status);
  // eventos atrasados de uma subscrição antiga não apagam a atual
  if (ended && bill?.stripe_subscription_id && bill.stripe_subscription_id !== sub.id) return null;

  let row: Record<string, unknown>;
  if (ended) {
    const { data: p } = await admin.from("profiles").select("sub_until").eq("id", userId).maybeSingle();
    const giftLeft = !!p?.sub_until && p.sub_until >= lisbonDate();
    row = { subscription: giftLeft ? "gift" : "free", billing_plan: null, trial_ends_on: null, pause_until: null, sub_promo: null, price_eur: null, half_until: null, cancel_at: null };
  } else {
    const item = sub.items?.data?.[0];
    const price = item?.price;
    const plan = price?.recurring?.interval === "year" ? "anual" : "mensal";
    const paused = !!sub.pause_collection || sub.status === "paused";
    const periodEnd = item?.current_period_end ?? sub.current_period_end;
    const halfEnd = sub.discount?.coupon?.id === COUPON_HALF ? unixToDate(sub.discount.end) : null;
    row = {
      subscription: paused ? "paused" : sub.status === "trialing" ? "trial" : "active", // past_due conta como ativa enquanto o Stripe tenta cobrar de novo
      billing_plan: plan,
      trial_ends_on: sub.status === "trialing" ? unixToDate(sub.trial_end) : null,
      pause_until: paused ? unixToDate(sub.pause_collection?.resumes_at) : null,
      sub_promo: sub.metadata?.promo || null,
      price_eur: price?.unit_amount != null ? price.unit_amount / 100 : null,
      half_until: halfEnd,
      cancel_at: sub.cancel_at_period_end ? unixToDate(periodEnd) : unixToDate(sub.cancel_at),
    };
  }
  const { error } = await admin.from("profiles").update(row).eq("id", userId);
  if (error) throw new Error("profile update failed: " + error.message);
  await admin.from("billing_customers").update({
    stripe_subscription_id: ended ? null : sub.id,
    had_subscription: true,
    updated_at: new Date().toISOString(),
  }).eq("user_id", userId);
  return row;
}

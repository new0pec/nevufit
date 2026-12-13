// nevufit · lembretes por notificação para registar o peso a meio da semana de treino
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const ORIGINS = ["https://www.nuvifit.app", "https://nuvifit.app", "https://nuvifit.vercel.app", "https://www.nevufit.com", "https://nevufit.com"];
const PUSH_HOSTS = [/\.googleapis\.com$/, /\.push\.apple\.com$/, /\.mozilla\.com$/, /\.notify\.windows\.com$/, /\.mozaws\.net$/];
// dias de treino por semana (0 = domingo) — igual à app
const SCHED: Record<number, number[]> = { 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 5, 6], 6: [1, 2, 3, 4, 5, 6], 7: [1, 2, 3, 4, 5, 6, 0] };
const midDay = (days: number) => { const s = SCHED[days] || SCHED[4]; return s[Math.floor(s.length / 2)]; };
const SEND_HOUR = 9;

const TEXT = {
  pt: { title: "Hora de te pesares ⚖️", body: "Estás a meio da semana de treino. Regista o teu peso para veres a tua evolução." },
  en: { title: "Time to weigh in ⚖️", body: "You're halfway through your training week. Log your weight to see your progress." },
};
const TEST = {
  pt: { title: "Lembretes ativos", body: "Vais receber um lembrete a meio da tua semana de treino para registares o peso." },
  en: { title: "Reminders on", body: "You'll get a reminder halfway through your training week to log your weight." },
};

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
const json = (req: Request, data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

async function secret(name: string): Promise<string | null> {
  const { data, error } = await db.rpc("push_get_secret", { p_name: name });
  if (error) throw error;
  return data as string | null;
}
let vapidReady = false;
async function vapid() {
  let pub = await secret("push_vapid_public"), priv = await secret("push_vapid_private");
  if (!pub || !priv) {
    const k = webpush.generateVAPIDKeys();
    await db.rpc("push_set_secret", { p_name: "push_vapid_public", p_value: k.publicKey });
    await db.rpc("push_set_secret", { p_name: "push_vapid_private", p_value: k.privateKey });
    pub = await secret("push_vapid_public"); priv = await secret("push_vapid_private");
  }
  if (!vapidReady) { webpush.setVapidDetails("mailto:geral@nuvifit.app", pub!, priv!); vapidReady = true; }
  return pub!;
}

function validSub(s: any) {
  try {
    const u = new URL(s?.endpoint);
    return u.protocol === "https:" && PUSH_HOSTS.some((r) => r.test(u.hostname)) &&
      typeof s?.keys?.p256dh === "string" && typeof s?.keys?.auth === "string" && s.endpoint.length < 1000;
  } catch { return false; }
}
const okTz = (tz: string) => { try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; } };
const isoDate = (s: string | null | undefined) => (s && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null);

function localParts(tz: string, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false, weekday: "short" })
    .formatToParts(now).map((x) => [x.type, x.value]));
  const date = `${p.year}-${p.month}-${p.day}`;
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday as string);
  const d = new Date(date + "T12:00:00Z"); const back = (wd + 6) % 7; d.setUTCDate(d.getUTCDate() - back);
  return { date, hour: +p.hour % 24, wd, weekStart: d.toISOString().slice(0, 10) };
}

async function send(row: any, msg: { title: string; body: string }, tag: string) {
  try {
    await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } },
      JSON.stringify({ ...msg, url: "/?weigh=1", tag }), { TTL: 60 * 60 * 12, urgency: "normal" });
    return "sent";
  } catch (e: any) {
    if (e?.statusCode === 404 || e?.statusCode === 410) { await db.from("push_subscriptions").delete().eq("endpoint", row.endpoint); return "gone"; }
    console.error("push failed", e?.statusCode, e?.body);
    return "error";
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  let b: any = {};
  try { b = await req.json(); } catch { return json(req, { error: "json" }, 400); }

  try {
    switch (b.action) {
      case "key":
        return json(req, { publicKey: await vapid() });

      case "subscribe": {
        if (!validSub(b.subscription)) return json(req, { error: "subscription" }, 400);
        const days = Math.min(7, Math.max(3, Math.round(+b.days || 4)));
        const row: any = {
          endpoint: b.subscription.endpoint, p256dh: b.subscription.keys.p256dh, auth: b.subscription.keys.auth,
          days, tz: okTz(b.tz) ? b.tz : "Europe/Lisbon", lang: b.lang === "en" ? "en" : "pt",
          last_weighed: isoDate(b.lastWeighed), updated_at: new Date().toISOString(),
        };
        // liga à conta só se o pedido trouxer a sessão dessa pessoa
        const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
        if (tok && tok.split(".").length === 3) { const { data } = await db.auth.getUser(tok); if (data?.user) row.user_id = data.user.id; }
        const { error } = await db.from("push_subscriptions").upsert(row, { onConflict: "endpoint" });
        if (error) throw error;
        return json(req, { ok: true });
      }

      case "update": {
        if (typeof b.endpoint !== "string") return json(req, { error: "endpoint" }, 400);
        const patch: any = { updated_at: new Date().toISOString() };
        if (b.days) patch.days = Math.min(7, Math.max(3, Math.round(+b.days)));
        if (b.lang) patch.lang = b.lang === "en" ? "en" : "pt";
        if (b.tz && okTz(b.tz)) patch.tz = b.tz;
        if ("lastWeighed" in b) patch.last_weighed = isoDate(b.lastWeighed);
        await db.from("push_subscriptions").update(patch).eq("endpoint", b.endpoint);
        return json(req, { ok: true });
      }

      case "unsubscribe":
        if (typeof b.endpoint === "string") await db.from("push_subscriptions").delete().eq("endpoint", b.endpoint);
        return json(req, { ok: true });

      case "test": {
        if (typeof b.endpoint !== "string") return json(req, { error: "endpoint" }, 400);
        const { data: row } = await db.from("push_subscriptions").select("*").eq("endpoint", b.endpoint).maybeSingle();
        if (!row) return json(req, { error: "not_found" }, 404);
        if (row.last_test && Date.now() - new Date(row.last_test).getTime() < 30_000) return json(req, { error: "too_soon" }, 429);
        await vapid();
        await db.from("push_subscriptions").update({ last_test: new Date().toISOString() }).eq("endpoint", b.endpoint);
        return json(req, { result: await send(row, TEST[row.lang as "pt" | "en"] || TEST.pt, "nevufit-test") });
      }

      case "cron": {
        const want = await secret("push_cron");
        if (!want || req.headers.get("x-cron-secret") !== want) return json(req, { error: "forbidden" }, 403);
        await vapid();
        const { data: rows, error } = await db.from("push_subscriptions").select("*");
        if (error) throw error;

        const due = (rows || []).filter((r) => {
          const t = localParts(r.tz);
          if (t.wd !== midDay(r.days) || t.hour < SEND_HOUR || r.last_sent === t.date) return false;
          if (r.last_weighed && r.last_weighed >= t.weekStart) return false; // já registou esta semana
          return true;
        });

        let sent = 0;
        const BATCH = 20;
        for (let i = 0; i < due.length; i += BATCH) {
          const chunk = due.slice(i, i + BATCH);
          await Promise.allSettled(chunk.map(async (r) => {
            const t = localParts(r.tz);
            const res = await send(r, TEXT[r.lang as "pt" | "en"] || TEXT.pt, "nevufit-weigh");
            if (res === "sent") {
              sent++;
              await db.from("push_subscriptions").update({ last_sent: t.date }).eq("endpoint", r.endpoint);
            }
          }));
        }
        return json(req, { checked: rows?.length || 0, due: due.length, sent });
      }
    }
    return json(req, { error: "action" }, 400);
  } catch (e) {
    console.error(e);
    return json(req, { error: "server" }, 500);
  }
});

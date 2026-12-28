// nevufit · envia por email um código de oferta (vitalício ou por meses; só administradores).
// Suporta português (pt) e inglês (en): usa o idioma escolhido no painel de administrador (campo "lang" do pedido); por defeito, português.
// Envia pela caixa de email própria (segredos SMTP_HOST, SMTP_USER, SMTP_PASS e, opcional, SMTP_PORT, por defeito 465)
// ou, em alternativa, pela Resend (RESEND_API_KEY). O remetente é MAIL_FROM ou, por defeito, «nevufit <SMTP_USER>».
import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6.9.16";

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
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

function mail(code: string, months: number | null, lang: "pt" | "en" = "pt") {
  const en = lang === "en";
  const dur = (n: number) =>
    en
      ? (n === 12 ? "1 year" : n === 1 ? "1 month" : `${n} months`)
      : (n === 12 ? "1 ano" : n === 1 ? "1 mês" : `${n} meses`);

  const what = en
    ? (months ? `${dur(months)} of nevufit Premium` : "nevufit Premium forever")
    : (months ? `${dur(months)} de nevufit Premium` : "a nevufit Premium para sempre");

  const subject = en ? `You've been gifted ${what} 🎁` : `Ofereceram-te ${what} 🎁`;
  const intro = en
    ? `All workouts, recipes, weekly meal plan, shopping list and meal history${months ? ", completely free." : ", completely free, forever."}`
    : `Todos os treinos, receitas, plano semanal, lista de compras e histórico de refeições${months ? ", sem pagar nada." : ", sem pagar nada, para sempre."}`;

  const steps = en
    ? [
        "Open www.nevufit.com on your phone (on iPhone, use Safari).",
        "To install it as an app: on iPhone tap Share → «Add to Home Screen»; on Android, tap ⋮ → «Install app».",
        "Create your account or sign in with this email (the code only works on this account).",
        "Go to Profile and enter your code under «I have a code».",
        months
          ? `Type the code above and tap Activate. Done: you have ${dur(months)} of Premium.`
          : "Type the code above and tap Activate. Done: you have Premium forever.",
      ]
    : [
        "Abre www.nevufit.com no telemóvel (no iPhone, usa o Safari).",
        "Para a teres como app: no iPhone toca em Partilhar → «Adicionar ao ecrã principal»; no Android, no menu ⋮ → «Instalar app».",
        "Cria a tua conta ou entra com este email (o código só funciona nesta conta).",
        "Vai a Perfil e escreve o código em «Tenho um código» (no cartão Versão gratuita).",
        months
          ? `Escreve o código acima e toca em Ativar. Pronto: tens ${dur(months)} de Premium.`
          : "Escreve o código acima e toca em Ativar. Pronto: tens o Premium para sempre.",
      ];

  const lblCode = en ? "YOUR CODE" : "O TEU CÓDIGO";
  const lblHow = en ? "How to use" : "Como usar";
  const lblCta = en ? "Open nevufit" : "Abrir a nevufit";
  const lblOnce = en ? "This code can only be used once." : "O código só pode ser usado uma vez.";
  const lblBye = en ? "Enjoy your workouts!" : "Bons treinos!";
  const lblHi = en ? "Hi!" : "Olá!";

  const text = `${lblHi}\n\n${subject.replace(" 🎁", "")}: ${intro}\n\n${lblCode}: ${code}\n\n${lblHow}:\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n${lblOnce}\n\n${lblBye}\nnevufit · www.nevufit.com`;

  const html = `<!doctype html><html lang="${lang}"><body style="margin:0;background:#f3ede3;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#33291a">
<div style="max-width:520px;margin:0 auto;padding:28px 20px">
<div style="font-size:34px;line-height:.86;letter-spacing:-1.5px;margin-bottom:22px"><b style="font-weight:800">nevu</b><br><span style="font-weight:800;color:#8f7d5e">fit.</span></div>
<div style="background:#fffaf2;border-radius:22px;padding:26px;border:1px solid rgba(163,145,113,.25)">
<h1 style="font-size:24px;letter-spacing:-.5px;margin:0 0 8px">${esc(subject)}</h1>
<p style="margin:0 0 20px;color:#6f6250;font-size:15px;line-height:1.5">${esc(intro)}</p>
<div style="background:#33291a;color:#f7f1e7;border-radius:16px;padding:18px;text-align:center"><div style="font-size:12px;font-weight:700;letter-spacing:2px;color:#d8c29a">${lblCode}</div><div style="font-size:22px;font-weight:800;letter-spacing:2px;margin-top:6px;font-family:Menlo,Consolas,monospace">${esc(code)}</div></div>
<h2 style="font-size:16px;margin:24px 0 10px">${lblHow}</h2>
<ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.55;color:#33291a">${steps.map((s) => `<li style="margin-bottom:6px">${esc(s)}</li>`).join("")}</ol>
<p style="text-align:center;margin:24px 0 4px"><a href="https://www.nevufit.com" style="display:inline-block;background:#8f7d5e;color:#fff;text-decoration:none;font-weight:700;padding:13px 24px;border-radius:14px">${lblCta}</a></p>
<p style="font-size:13px;color:#8f7d5e;margin:16px 0 0;text-align:center">${lblOnce}</p>
</div><p style="font-size:12px;color:#8f7d5e;text-align:center;margin-top:18px">nevufit · www.nevufit.com</p></div></body></html>`;

  return { subject, text, html };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json(req, { error: "unauthorized" }, 401);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: u } = await db.auth.getUser(token);
  if (!u?.user) return json(req, { error: "unauthorized" }, 401);
  const { data: adm } = await db.from("admins").select("user_id").eq("user_id", u.user.id).maybeSingle();
  if (!adm) return json(req, { error: "forbidden" }, 403);

  let body: { code?: string; lang?: string } = {};
  try { body = await req.json(); } catch { /* vazio */ }
  const code = String(body.code || "").toUpperCase().trim();
  if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/.test(code)) return json(req, { error: "bad_code" }, 400);

  const { data: g } = await db
    .from("gift_codes")
    .select("code,recipient_email,lifetime,months,redeemed_by")
    .eq("code", code)
    .maybeSingle();
  if (!g || !g.recipient_email || (!g.lifetime && !g.months)) return json(req, { error: "not_found" }, 404);
  if (g.redeemed_by) return json(req, { error: "already_redeemed" }, 409);

  const lang: "pt" | "en" = body.lang === "en" ? "en" : "pt";
  const m = mail(code, g.lifetime ? null : Number(g.months), lang);

  const host = Deno.env.get("SMTP_HOST"), user = Deno.env.get("SMTP_USER"), pass = Deno.env.get("SMTP_PASS");
  const key = Deno.env.get("RESEND_API_KEY");
  if (host && user && pass) {
    const port = Number(Deno.env.get("SMTP_PORT") || 465);
    try {
      const t = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
      await t.sendMail({
        from: Deno.env.get("MAIL_FROM") || `nevufit <${user}>`,
        to: g.recipient_email,
        subject: m.subject,
        text: m.text,
        html: m.html,
      });
    } catch (e) {
      console.error("smtp", String(e).slice(0, 300));
      return json(req, { sent: false, error: "send_failed" });
    }
  } else if (key) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: Deno.env.get("MAIL_FROM") || "nevufit <codigo@nevufit.com>",
        to: [g.recipient_email],
        subject: m.subject,
        text: m.text,
        html: m.html,
      }),
    });
    if (!r.ok) return json(req, { sent: false, error: "send_failed", status: r.status });
  } else {
    return json(req, { sent: false, error: "not_configured" });
  }
  await db.from("gift_codes").update({ emailed_at: new Date().toISOString() }).eq("code", code);
  return json(req, { sent: true });
});

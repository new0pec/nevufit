#!/usr/bin/env python3
import argparse
import base64
import hashlib
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent
ROOT = SRC.parent

SB = "https://ruacruhgxshtmwnobqbq.supabase.co"

# Sentry (monitorização de erros). O DSN é público por natureza: só permite enviar eventos.
SENTRY_DSN = "https://767ed989d715fbad17d09983076b4855@o4512585590702080.ingest.de.sentry.io/4512585613181008"
SENTRY_INGEST = "https://o4512585590702080.ingest.de.sentry.io"
SENTRY_SDK = "/vendor/sentry-11.27.0/bundle.tracing.min.js"
SENTRY_INIT = (
    "(function(){if(!window.Sentry)return;var h=location.hostname;Sentry.init({"
    f'dsn:"{SENTRY_DSN}",'
    'release:"nevufit@__SENTRY_RELEASE__",'
    'environment:/(^|\\.)(nuvifit\\.app|nevufit\\.com)$/.test(h)?"production":(h==="localhost"||h==="127.0.0.1")?"local":"preview",'
    "sendDefaultPii:false,"
    "integrations:[Sentry.browserTracingIntegration()],"
    "tracesSampleRate:0.2,"
    # Sem cabeçalhos de tracing para o Supabase: o CORS de lá é restrito e os pedidos falhariam.
    "tracePropagationTargets:[]"
    "})})()"
)

# PostHog (análise de produto), sem cookies: nada fica guardado no telemóvel e não é preciso aviso de cookies.
# A chave do projeto é pública por natureza: só permite enviar eventos.
POSTHOG_KEY = "phc_pRrCowxAfYKET7jHMCAYjHuTcZ573B6thFwgqgNwnLfz"
POSTHOG_HOST = "https://eu.i.posthog.com"
POSTHOG_ASSETS = "https://eu-assets.i.posthog.com"  # só para ler as definições do projeto (connect-src, não scripts)
POSTHOG_SDK = "/vendor/posthog-js-1.458.9/array.no-external.js"
# Snippet oficial do PostHog; a única mudança é carregar a biblioteca guardada em vendor/ em vez da CDN.
POSTHOG_SNIPPET = (
    '!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}'
    f'(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src="{POSTHOG_SDK}",'
    '(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);'
)
POSTHOG_INIT = (
    "(function(){var h=location.hostname;"
    f'posthog.init("{POSTHOG_KEY}",{{'
    f'api_host:"{POSTHOG_HOST}",'
    'defaults:"2026-08-30",'
    'cookieless_mode:"always",'
    # Só os eventos que a app envia: sem cliques automáticos (podiam levar texto do ecrã), gravações ou inquéritos.
    "autocapture:false,rageclick:false,capture_dead_clicks:false,enable_heatmaps:false,"
    "disable_session_recording:true,disable_surveys:true,capture_exceptions:false,"
    "mask_personal_data_properties:true"
    "});"
    'posthog.register({environment:/(^|\\.)(nuvifit\\.app|nevufit\\.com)$/.test(h)?"production":(h==="localhost"||h==="127.0.0.1")?"local":"preview",'
    'app_release:"__SENTRY_RELEASE__"})})()'
)
MEDIA_BASE = f"{SB}/storage/v1/object/public/media/v1/"

ALL_IMGS = [
    "ceia_iogurte", "ceia_quark", "ceia_cacau", "grao_bowl", "risotto",
    "frango_quinoa", "almondegas", "vaca_bowl", "porco_bdoce", "salmao_selv",
    "bacalhau_bras", "pescada_cuscuz", "atum_pesto", "papas", "tosta_ovo",
    "iog_kiwi", "panquecas", "pao_queijo", "batido_morango", "iogurte",
    "tosta", "salmao", "frango", "batido", "aveia", "lentilhas", "grao",
    "tofu", "salmao_frango", "salmao_tofu", "salmao_semabacate",
    "frango_salmao", "frango_tofu", "frango_feijao", "tosta_tomate",
    "tosta_humus", "aveia_frutos", "grao_abacate", "grao_semazeitonas",
    "tofu_frango", "tofu_grao", "salmao_frango_semabacate",
    "tosta_humus_tomate", "tofu_feijao", "obbg",
]

LOCAL_IMG = {
    "ceia_iogurte", "ceia_quark", "ceia_cacau", "grao_bowl", "risotto",
    "frango_quinoa", "almondegas", "vaca_bowl", "porco_bdoce", "salmao_selv",
    "bacalhau_bras", "pescada_cuscuz", "atum_pesto", "papas", "tosta_ovo",
    "iog_kiwi", "panquecas", "pao_queijo", "batido_morango",
}

CFG = (
    f'<script src="{SENTRY_SDK}"></script>\n'
    f"<script>{SENTRY_INIT}</script>\n"
    f"<script>{POSTHOG_SNIPPET}{POSTHOG_INIT}</script>\n"
    '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>\n'
    '<script defer src="/_vercel/insights/script.js"></script>\n'
    f'<script>window.NUVIFIT_CFG={{url:"{SB}",key:"sb_publishable_GtwR4cXP0Zx3TTrZndQ-mg_Ieg1rxAH"}};</script>\n'
    '<script src="/vendor/supabase-js-2.45.4/supabase.js"></script>\n'
    "<script>"
)

PWA_META = (
    '<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">\n'
    '<meta name="apple-mobile-web-app-title" content="nevufit">\n'
    '<meta name="theme-color" content="#f7f3ec">\n'
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">\n'
    '<link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">\n'
    '<link rel="icon" href="/favicon-32.png?v=3" sizes="32x32" type="image/png">\n'
    '<link rel="alternate icon" href="/favicon.ico?v=3">\n'
    '<link rel="manifest" href="/manifest.json?v=3">\n'
    '<meta name="viewport"'
)


def load_assembled_template() -> str:
    html = (SRC / "template.html").read_text(encoding="utf-8")
    css_path = SRC / "styles.css"
    js_path = SRC / "app.js"
    if "/* __INLINE_CSS__ */" in html and css_path.exists():
        html = html.replace("/* __INLINE_CSS__ */", css_path.read_text(encoding="utf-8").strip(), 1)
    if "/* __INLINE_JS__ */" in html and js_path.exists():
        html = html.replace("/* __INLINE_JS__ */", js_path.read_text(encoding="utf-8").strip(), 1)
    return html


def build_web(template: str) -> None:
    s = re.sub(
        r"__IMG_([a-z_]+)__",
        lambda m: f"/img/{m.group(1)}.jpg" if m.group(1) in LOCAL_IMG else f"{MEDIA_BASE}img/{m.group(1)}.jpg",
        template,
    )
    assert "__IMG_" not in s, "Existem placeholders __IMG_ por substituir!"

    release = hashlib.sha256(template.encode()).hexdigest()[:12]
    s = s.replace("<script>", CFG.replace("__SENTRY_RELEASE__", release), 1)
    s = s.replace('<meta name="viewport"', PWA_META, 1)

    hashes = [
        "'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode()).digest()).decode() + "'"
        for m in re.finditer(r"<script>(.*?)</script>", s, re.S)
    ]
    csp = (
        "default-src 'self'; "
        f"script-src 'self' {' '.join(hashes)}; "
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src 'self' data: https://fonts.gstatic.com; "
        f"img-src 'self' data: blob: {SB}; "
        f"media-src 'self' blob: {SB}; "
        f"connect-src 'self' {SB} wss://ruacruhgxshtmwnobqbq.supabase.co {SENTRY_INGEST} {POSTHOG_HOST} {POSTHOG_ASSETS}; "
        "worker-src 'self'; manifest-src 'self'; "
        "object-src 'none'; base-uri 'none'; form-action 'self'"
    )
    s = s.replace(
        '<meta charset="utf-8">',
        f'<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="{csp}">',
        1,
    )
    assert "Content-Security-Policy" in s

    out = ROOT / "index.html"
    out.write_text(s, encoding="utf-8")
    print(f"[web] {out} ({len(s):,} bytes, {len(hashes)} inline scripts)")


def build_offline(template: str) -> None:
    t = template
    for n in ALL_IMGS:
        img_path = SRC / "img" / f"{n}.jpg"
        if not img_path.exists():
            img_path = ROOT / "img" / f"{n}.jpg"
        b64 = base64.b64encode(img_path.read_bytes()).decode()
        t = t.replace(f"__IMG_{n}__", f"data:image/jpeg;base64,{b64}")
    assert "__IMG_" not in t, "Existem placeholders __IMG_ por substituir!"

    out = SRC / "index-offline.html"
    out.write_text(t, encoding="utf-8")
    print(f"[offline] {out} ({len(t):,} bytes)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build da aplicação nevufit")
    parser.add_argument("--offline", action="store_true", help="Gera também a versão standalone com imagens em Base64")
    args = parser.parse_args()

    template = load_assembled_template()
    build_web(template)
    if args.offline:
        build_offline(template)


if __name__ == "__main__":
    main()

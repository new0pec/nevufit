# nevufit

Aplicação web progressiva (PWA) de treino e nutrição em português (e inglês), alojada na **Vercel** com backend em **Supabase**.

## Funcionalidades

- **Treinos personalizados:** planos semanais (3 a 7 dias, 15 a 60 min, casa ou ginásio), rotina de chão 20×3, biblioteca de exercícios com favoritos e sessões de Yoga/Pilates.
- **Nutrição:** receitas adaptadas a alergias e preferências, construtor de pratos com valores nutricionais, plano semanal de refeições, lista de compras automática por secções e histórico.
- **Progresso:** registo semanal de peso, cálculo de IMC, gráficos de evolução e celebração de meta atingida.
- **Notificações Push:** lembretes automáticos de pesagem a meio da semana de treino via Web Push + `pg_cron`.
- **Subscrições, convites e administração:** sistema de convites (referrals), códigos de oferta (mensais e vitalícios) com envio de email e painel de estatísticas para administradores.

## Estrutura do Projeto

```text
.
├── index.html                  # Ficheiro final gerado pelo build.py (servido pela Vercel; não editar à mão)
├── manifest.json               # Manifesto PWA
├── sw.js                       # Service Worker (só notificações push; não guarda a app em cache)
├── vercel.json                 # Cabeçalhos de segurança, cache e redirecionamentos
├── img/                        # Imagens locais de receitas
├── themes/                     # Pré-visualizações dos temas de cores
├── vendor/                     # Biblioteca Supabase JS local
├── src/
│   ├── template.html           # Estrutura HTML base
│   ├── styles.css              # Estilos CSS (extraído por split_template.py)
│   ├── app.js                  # Lógica JavaScript (extraído por split_template.py)
│   ├── split_template.py       # Script único para separar template.html em CSS e JS
│   └── build.py                # Compila template + CSS + JS -> index.html (com hashes CSP)
└── supabase/
    ├── migrations/             # Migrações SQL (schema, RLS, triggers, RPCs, pg_cron)
    └── functions/              # Edge Functions (delete-account, gift-email, push)
```

## Desenvolvimento Local

1. **Separar CSS e JS (já feito no repositório; só é preciso se o `template.html` voltar a ter tudo junto):**
   ```bash
   python src/split_template.py
   ```
   *(Cria uma cópia de segurança em `src/template.html.bak`.)*

2. **Editar e gerar o `index.html` de produção:** as alterações fazem-se em `src/app.js` (lógica), `src/styles.css` (estilos) e `src/template.html` (estrutura). Depois:
   ```bash
   python src/build.py
   ```
   *(Opcional: `python src/build.py --offline` gera também `src/index-offline.html` com imagens em Base64.)*

3. **Testar localmente:**
   Serve a raiz do projeto com qualquer servidor estático, por exemplo:
   ```bash
   python -m http.server 8000
   ```

## Deploy

### Frontend (Vercel)
Basta fazer `git push` para o repositório ligado à Vercel após correr `python src/build.py`.

### Backend (Supabase)
1. **Aplicar migrações SQL — só a migração nova, uma de cada vez:**
   - Cria o ficheiro em `supabase/migrations/` com data e hora no nome (ex.: `20261210180000_descricao.sql`).
   - Testa-o primeiro numa transação desfeita no fim (`begin; … rollback;`) e só depois aplica-o, no SQL Editor do painel do Supabase (ou pelo Claude, com o conector Supabase).
   - Depois de aplicar, corre os avisos de segurança e de desempenho do Supabase.

   > ⚠️ **Não uses `supabase db push`.** As versões registadas no Supabase não coincidem com os nomes dos ficheiros (por exemplo, `20261120130000_brisa_core_schema.sql` está registada como `20261120142425`). O comando ia tentar aplicar de novo todas as migrações.

2. **Fazer deploy das Edge Functions:**
   ```bash
   supabase functions deploy delete-account
   supabase functions deploy gift-email
   supabase functions deploy push --no-verify-jwt
   ```
   *(A `push` tem de ser publicada com `--no-verify-jwt`: o agendamento automático chama-a sem sessão e protege-se com o segredo `push_cron`. Sem esta opção, os lembretes deixam de ser enviados.)*

### Segredos das Edge Functions (Supabase)
Configura os segredos no painel do Supabase (ou via `supabase secrets set`):

| Variável | Função | Obrigatória | Descrição |
| --- | --- | --- | --- |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | `gift-email` | Sim (ou Resend) | Credenciais SMTP para envio de códigos de oferta |
| `SMTP_PORT` | `gift-email` | Não | Porta SMTP (por defeito `465`) |
| `RESEND_API_KEY` | `gift-email` | Alternativa | API key da Resend caso não uses SMTP |
| `MAIL_FROM` | `gift-email` | Não | Remetente (ex.: `nevufit <codigo@nevufit.com>`) |

*(O segredo `push_cron` é criado pela migração dos lembretes e as chaves VAPID são geradas pela própria função `push` na primeira utilização. Ficam todos guardados no Supabase Vault; não é preciso configurá-los.)*

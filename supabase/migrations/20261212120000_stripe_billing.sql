-- Pagamentos reais com Stripe.
-- Liga cada conta ao seu cliente Stripe. Só o servidor (service_role) lê e escreve: a app não tem acesso nenhum.
create table if not exists public.billing_customers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text not null unique,
  stripe_subscription_id text unique,
  had_subscription boolean not null default false, -- já teve uma subscrição paga ou em teste (o teste grátis e o desconto de convite são só uma vez)
  half_used boolean not null default false,        -- já usou a oferta "3 meses a metade do preço"
  updated_at timestamptz not null default now()
);
alter table public.billing_customers enable row level security;
revoke all on public.billing_customers from anon, authenticated;

-- Data em que a subscrição termina, quando foi cancelada mas ainda está paga até ao fim do período.
alter table public.profiles add column if not exists cancel_at date;

-- Os campos de faturação só mudam pelo servidor. Igual à versão anterior, mais o cancel_at.
create or replace function public.protect_profile_billing()
 returns trigger language plpgsql set search_path to '' as $function$
begin
  if coalesce(auth.role(), '') = 'service_role' or current_user in ('postgres','supabase_admin') then
    return new;
  end if;
  new.subscription := old.subscription;
  new.billing_plan := old.billing_plan;
  new.trial_ends_on := old.trial_ends_on;
  new.sub_until := old.sub_until;
  new.pause_until := old.pause_until;
  new.sub_promo := old.sub_promo;
  new.price_eur := old.price_eur;
  new.half_until := old.half_until;
  new.cancel_at := old.cancel_at;
  new.addons := old.addons;
  if old.referral_code is not null then
    new.referral_code := old.referral_code;
  elsif new.referral_code is not null
    and old.subscription not in ('active','paused')
    and not (old.id = auth.uid() and public.is_admin()) then
    new.referral_code := null;
  end if;
  if old.referred_by is not null then new.referred_by := old.referred_by;
  elsif new.referred_by is not null and new.referred_by = new.referral_code then new.referred_by := null;
  end if;
  return new;
end $function$;

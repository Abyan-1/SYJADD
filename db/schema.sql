-- =============================================================================
-- SYJADD website database (Supabase / PostgreSQL)
-- Run once in Supabase → SQL Editor → New query → paste → Run.
--
-- Security model
--   * Row Level Security is ON for every table and there are NO policies for
--     the `anon` or `authenticated` roles, so the public API key can neither
--     read nor write anything.
--   * The website writes through server-side API routes on Vercel using the
--     SERVICE ROLE key, which bypasses RLS. That key is never sent to browsers.
--   * Staff read and update submissions in the Supabase dashboard
--     (Table Editor), e.g. to move a volunteer from 'new' to 'interview'.
-- =============================================================================

-- ---------- Enumerations ------------------------------------------------------
do $$ begin
  create type volunteer_status as enum ('new', 'interview', 'accepted', 'declined');
exception when duplicate_object then null; end $$;

do $$ begin
  create type partner_type as enum ('corporate', 'ngo', 'institutional', 'other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type request_status as enum ('new', 'in_progress', 'closed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type contact_topic as enum ('general', 'donation', 'volunteer', 'partnership', 'media');
exception when duplicate_object then null; end $$;

do $$ begin
  create type pledge_method as enum ('bank_transfer', 'mobile_money');
exception when duplicate_object then null; end $$;

do $$ begin
  create type pledge_status as enum ('pending', 'received', 'cancelled');
exception when duplicate_object then null; end $$;

-- ---------- Volunteer applications (Get Involved → Volunteer) -----------------
create table if not exists volunteers (
  id             bigint generated always as identity primary key,
  full_name      text        not null check (char_length(full_name) between 2 and 120),
  email          text        not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  country        text        check (char_length(country) <= 80),
  skills         text        check (char_length(skills) <= 1000),
  availability   text        check (char_length(availability) <= 200),
  message        text        check (char_length(message) <= 3000),
  status         volunteer_status not null default 'new',
  consent_given  boolean     not null check (consent_given = true),
  staff_notes    text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists volunteers_status_idx on volunteers (status, created_at desc);

-- ---------- Partnership requests (Get Involved → Partner) ---------------------
create table if not exists partner_requests (
  id             bigint generated always as identity primary key,
  organization   text        not null check (char_length(organization) between 2 and 160),
  contact_name   text        not null check (char_length(contact_name) between 2 and 120),
  email          text        not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  type           partner_type not null default 'other',
  message        text        check (char_length(message) <= 3000),
  status         request_status not null default 'new',
  consent_given  boolean     not null check (consent_given = true),
  staff_notes    text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists partner_requests_status_idx on partner_requests (status, created_at desc);

-- ---------- Contact form (/contact) -------------------------------------------
create table if not exists contact_messages (
  id             bigint generated always as identity primary key,
  full_name      text        not null check (char_length(full_name) between 2 and 120),
  email          text        not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  topic          contact_topic not null default 'general',
  message        text        not null check (char_length(message) between 5 and 5000),
  status         request_status not null default 'new',
  consent_given  boolean     not null check (consent_given = true),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists contact_messages_status_idx on contact_messages (status, created_at desc);

-- ---------- Newsletter subscribers --------------------------------------------
create table if not exists newsletter_subscribers (
  id               bigint generated always as identity primary key,
  email            text        not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source           text        default 'website',
  subscribed_at    timestamptz not null default now(),
  unsubscribed_at  timestamptz
);
-- One row per address, case-insensitive.
create unique index if not exists newsletter_email_unique on newsletter_subscribers (lower(email));

-- ---------- Donation pledges (bank transfer / mobile money) -------------------
-- Card and PayPal gifts are handled entirely by the payment provider; the site
-- never sees or stores card data. For offline channels, the donor leaves a
-- pledge so the finance team can match the incoming transfer.
create table if not exists donation_pledges (
  id             bigint generated always as identity primary key,
  reference      text        not null unique,             -- e.g. SYJ-7K3Q9P, shown to donor
  full_name      text        not null check (char_length(full_name) between 2 and 120),
  email          text        not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  amount         numeric(12,2) not null check (amount > 0 and amount <= 1000000),
  currency       text        not null default 'USD' check (currency in ('USD', 'EUR', 'XOF')),
  frequency      text        not null default 'one-time' check (frequency in ('one-time', 'monthly')),
  method         pledge_method not null,
  program        text        constraint donation_pledges_program_check check (program in ('education', 'health-hygiene', 'youth-civic-engagement', 'environment')),
  status         pledge_status not null default 'pending',
  consent_given  boolean     not null check (consent_given = true),
  staff_notes    text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists donation_pledges_status_idx on donation_pledges (status, created_at desc);

-- ---------- updated_at trigger ------------------------------------------------
create or replace function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['volunteers', 'partner_requests', 'contact_messages', 'donation_pledges'] loop
    execute format('drop trigger if exists %I_updated_at on %I', t, t);
    execute format('create trigger %I_updated_at before update on %I for each row execute function set_updated_at()', t, t);
  end loop;
end $$;

-- ---------- Row Level Security: deny all public access ------------------------
alter table volunteers             enable row level security;
alter table partner_requests       enable row level security;
alter table contact_messages       enable row level security;
alter table newsletter_subscribers enable row level security;
alter table donation_pledges       enable row level security;

revoke all on volunteers, partner_requests, contact_messages, newsletter_subscribers, donation_pledges from anon, authenticated;

-- ---------- Data retention helper ---------------------------------------------
-- Personal data rule (PRD §11): delete inactive applicant data after the
-- retention period SYJADD sets. Default here: 24 months. Run manually or with
-- Supabase → Database → Cron (pg_cron):
--   select cron.schedule('purge-old-applicants', '0 3 1 * *', 'select purge_inactive_personal_data(24)');
create or replace function purge_inactive_personal_data(months integer default 24)
returns void language sql as $$
  delete from volunteers       where status in ('declined', 'new') and created_at < now() - make_interval(months => months);
  delete from partner_requests where status = 'closed'           and created_at < now() - make_interval(months => months);
  delete from contact_messages where status = 'closed'           and created_at < now() - make_interval(months => months);
$$;

-- =============================================================================
-- Migration 002: new SYJADD program list (November 2026)
--
-- SYJADD's focus changed to youth development: education, health & hygiene,
-- youth & civic engagement, and environment. The donation_pledges table only
-- accepted the old program slugs, so pledges for the new programs would fail.
--
-- Run ONCE in Supabase → SQL Editor → New query → paste → Run.
-- Safe to run on a database created from the original schema.sql.
-- =============================================================================

-- Old pledges (if any) that point to removed programs become "where needed most".
update donation_pledges
set program = null
where program in ('emergency-relief', 'clean-water', 'sanitation-hygiene', 'community-health');

-- Replace the check constraint (Postgres auto-named it donation_pledges_program_check).
alter table donation_pledges drop constraint if exists donation_pledges_program_check;
alter table donation_pledges
  add constraint donation_pledges_program_check
  check (program in ('education', 'health-hygiene', 'youth-civic-engagement', 'environment'));

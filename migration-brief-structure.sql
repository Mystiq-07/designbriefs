-- ================================================================
-- Migration: new 8-section brief structure
-- Run this in Supabase SQL Editor (Project → SQL Editor → New query)
-- ================================================================

-- Remove old fields
ALTER TABLE briefs DROP COLUMN IF EXISTS teaser;
ALTER TABLE briefs DROP COLUMN IF EXISTS company_description;
ALTER TABLE briefs DROP COLUMN IF EXISTS problem_statement;
ALTER TABLE briefs DROP COLUMN IF EXISTS what_to_design;

-- Add new fields
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS estimated_time text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS reference_url text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS the_company text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS the_user text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS the_problem text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS why_it_matters text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS your_task text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS constraints text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS what_good_looks_like text;
ALTER TABLE briefs ADD COLUMN IF NOT EXISTS out_of_scope text;

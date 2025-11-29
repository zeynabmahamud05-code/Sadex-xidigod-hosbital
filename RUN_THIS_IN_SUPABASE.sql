-- ============================================
-- SADEX XIDIGOD HOSPITAL - Database Fix
-- ============================================
-- Copy this code and run in Supabase SQL Editor
-- Link: https://supabase.com/dashboard/project/feaflatszkftzdzzuvyg/sql

-- Add city column to contact_submissions table
ALTER TABLE public.contact_submissions 
ADD COLUMN IF NOT EXISTS city TEXT NOT NULL DEFAULT 'Muqdisho';

-- Verify the table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable
FROM information_schema.columns
WHERE table_name = 'contact_submissions'
ORDER BY ordinal_position;

-- Test: View all columns
SELECT * FROM public.contact_submissions LIMIT 1;

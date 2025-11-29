-- ============================================
-- SADEX XIDIGOD HOSPITAL - Database Fix Script
-- ============================================
-- Run this in Supabase SQL Editor to fix the database

-- Step 1: Add city column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'contact_submissions' 
        AND column_name = 'city'
    ) THEN
        ALTER TABLE public.contact_submissions 
        ADD COLUMN city TEXT;
        
        RAISE NOTICE 'City column added successfully!';
    ELSE
        RAISE NOTICE 'City column already exists.';
    END IF;
END $$;

-- Step 2: Update existing records with default city
UPDATE public.contact_submissions 
SET city = 'Muqdisho' 
WHERE city IS NULL;

-- Step 3: Make city required for future submissions
ALTER TABLE public.contact_submissions 
ALTER COLUMN city SET NOT NULL;

-- Step 4: Verify the table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'contact_submissions'
ORDER BY ordinal_position;

-- Success message
DO $$ 
BEGIN
    RAISE NOTICE '✅ Database fixed successfully!';
    RAISE NOTICE '✅ City column is now available';
    RAISE NOTICE '✅ Contact form will work properly';
END $$;

-- Add city column to contact_submissions table
ALTER TABLE public.contact_submissions 
ADD COLUMN city TEXT;

-- Update existing records to have a default city (optional)
UPDATE public.contact_submissions 
SET city = 'Muqdisho' 
WHERE city IS NULL;

-- Make city required for future submissions
ALTER TABLE public.contact_submissions 
ALTER COLUMN city SET NOT NULL;

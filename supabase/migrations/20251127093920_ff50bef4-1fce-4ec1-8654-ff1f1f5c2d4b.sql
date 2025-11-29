-- Allow authenticated users to update doctors
CREATE POLICY "Authenticated users can update doctors"
ON public.doctors
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to update staff
CREATE POLICY "Authenticated users can update staff"
ON public.staff
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
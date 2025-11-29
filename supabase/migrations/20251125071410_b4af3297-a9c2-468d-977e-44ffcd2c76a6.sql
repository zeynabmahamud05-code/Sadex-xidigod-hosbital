-- Create doctors table
CREATE TABLE public.doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  image_url TEXT NOT NULL,
  bio TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;

-- Create policy to allow everyone to view doctors
CREATE POLICY "Anyone can view doctors"
ON public.doctors
FOR SELECT
TO public
USING (true);

-- Create staff table
CREATE TABLE public.staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;

-- Create policy to allow everyone to view staff
CREATE POLICY "Anyone can view staff"
ON public.staff
FOR SELECT
TO public
USING (true);

-- Create discounts table
CREATE TABLE public.discounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  discount_percentage INTEGER NOT NULL,
  valid_until TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.discounts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow everyone to view discounts
CREATE POLICY "Anyone can view discounts"
ON public.discounts
FOR SELECT
TO public
USING (true);

-- Insert sample doctors
INSERT INTO public.doctors (name, specialty, image_url, bio) VALUES
('Dr. Axmed Cali', 'Qalbi Takhaatar', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=500&fit=crop', 'Takhaatar khibrad leh oo ka shaqeeya cudurrada qalbiga iyo xididada. 15 sano oo waayo-aragnimo ah.'),
('Dr. Fatima Nuur', 'Carruurta Takhaatar', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=500&fit=crop', 'Takhaatar u takhasustay caafimaadka carruurta. Khibrad 12 sano ah oo ku saabsan daryeelka carruurta.'),
('Dr. Maxamed Xasan', 'Qalliinka Takhaatar', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&h=500&fit=crop', 'Khabiir ku takhasusay qalliinka iyo cudurrada caleemaha. 20 sano oo khibrad ah.');

-- Insert sample staff
INSERT INTO public.staff (name, position, image_url) VALUES
('Sahra Maxamed', 'Kalkaalisada Masuulka', 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop'),
('Cabdi Yuusuf', 'Qalabka Takhaatar', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop'),
('Maryan Cabdullahi', 'Kalkaaliso Caafimaad', 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400&h=400&fit=crop'),
('Cali Axmed', 'Maamulaha Guud', 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop');

-- Insert sample discounts
INSERT INTO public.discounts (title, description, discount_percentage, valid_until) VALUES
('Baarista Caafimaadka', 'Baaritaanka caafimaadka oo dhamaystiran ee jidhka oo dhami', 25, NOW() + INTERVAL '30 days'),
('Tallaalka Carruurta', 'Tallaallada carruurta oo dhami waxay helayaan qiimo jaban', 30, NOW() + INTERVAL '15 days'),
('Baarista Qalbiga', 'Baarista ECG iyo baaritaanka qalbiga oo dhamaystiran', 20, NOW() + INTERVAL '45 days');
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import DoctorsSection from "@/components/DoctorsSection";
import StaffSection from "@/components/StaffSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import QualitySection from "@/components/QualitySection";
import DiscountsSection from "@/components/DiscountsSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";

const Index = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <DoctorsSection />
      <StaffSection />
      <TestimonialsSection />
      <QualitySection />
      <DiscountsSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
};

export default Index;

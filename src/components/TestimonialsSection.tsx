import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Testimonial {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  date: string;
}

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("date", { ascending: false })
      .limit(6);

    if (error) {
      console.error("Error fetching testimonials:", error);
    } else if (data) {
      setTestimonials(data);
    }
  };

  // Default testimonials if database is empty
  const defaultTestimonials = [
    {
      id: "1",
      patient_name: "Axmed Cali",
      rating: 5,
      comment: "Adeegii aad ayuu u fiicnaa! Takhaatiirtu aad bay ii caawiyeen, waxaana helay daryeel tayo sare ah.",
      date: "2024-01-15"
    },
    {
      id: "2",
      patient_name: "Fadumo Maxamed",
      rating: 5,
      comment: "Isbitaalka ugu fiican ee aan tagay. Shaqaaluhuna way is xushmeeyaan, meeshuna way nadiif tahay.",
      date: "2024-01-10"
    },
    {
      id: "3",
      patient_name: "Cabdi Xasan",
      rating: 4,
      comment: "Adeeg wanaagsan oo degdeg ah. Waxaan ku bogaadin lahaa qof walba oo u baahan adeegyo caafimaad.",
      date: "2024-01-05"
    }
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <section id="testimonials" className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Waxay Ka Yiraahdeen Macaamiisheena
          </h2>
          <p className="text-lg text-muted-foreground">
            Faallooyinka macaamiisheena waa inay noo caawinaan inaan si fiican u adeegno
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayTestimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id} 
              className="hover-scale border-border bg-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? "fill-primary text-primary"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.comment}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{testimonial.patient_name}</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(testimonial.date).toLocaleDateString('so-SO')}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { Heart, Stethoscope, Activity, Baby, Brain, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Heart,
    title: "Daryeelka Wadnaha",
    description: "Baaritaan iyo daaweyn wadnaha heer sare ah oo ay qabtaan takhaatiir khaas ah.",
  },
  {
    icon: Stethoscope,
    title: "Qalab-dhirirka Guud",
    description: "Baaritaan guud oo jir ahaan oo caafimaad wanaagsan lagu helo.",
  },
  {
    icon: Activity,
    title: "Qalliinka Degdegga ah",
    description: "Adeegyo 24/7 ah oo degdeg loogu baahan yahay xaaladaha khatarta ah.",
  },
  {
    icon: Baby,
    title: "Daryeelka Carruurta",
    description: "Takhaatiir carruur oo khaas u ah daryeelka carruurta iyo dhallaanka.",
  },
  {
    icon: Brain,
    title: "Maskaxda iyo Dareemayaasha",
    description: "Daweyn iyo baaritaan cudurrada maskaxda iyo dareemayaasha.",
  },
  {
    icon: Eye,
    title: "Daryeelka Indhaha",
    description: "Baaritaan iyo daweyn indhaha oo uu qabtay takhaatiir khaas ah.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Adeegyadeenna
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Waxaan bixinaa adeegyo caafimaad oo heer sare ah oo ku salaysan tignoolajiyada casriga ah
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
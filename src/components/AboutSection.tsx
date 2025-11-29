import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Award, Clock } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Heart,
      title: "Daryeel Tayo Sare Ah",
      description: "Waxaan bixinnaa adeegyo caafimaad oo heer sare ah oo ku saleysan tacliinta iyo khibradda takhaatiirteena."
    },
    {
      icon: Users,
      title: "Koox Khibrad Leh",
      description: "Takhaatiir iyo shaqaale xirfad sare leh oo diyaar u ah inay kaa caawiyaan waqti kasta."
    },
    {
      icon: Award,
      title: "Aqoonsi Caalami Ah",
      description: "Isbitaalkeenu waxa uu helay shahaadooyin iyo aqoonsi caalami ah oo ku saabsan tayada adeegayada."
    },
    {
      icon: Clock,
      title: "Adeeg 24/7",
      description: "Waxaan u furan nahay 24 saac maalintii, 7 maalmood todobaadkii si aan u adeegno bulsheheena."
    }
  ];

  return (
    <section id="about" className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Naga Ogow Isbitaalkeena
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Isbitaalka Caafimaadka Horumarsan waxa uu ahaa xaruntaugu horreysay ee 
            bixisa adeegyo caafimaad tayo sare ah. Waxaan aaminsan nahay in qof waliba 
            uu xaq u leeyahay daryeel caafimaad oo heer sare ah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover-scale border-border bg-card transition-all duration-300 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 shadow-sm border border-border animate-fade-in">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Sano Khibrad</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Takhaatiir</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm text-muted-foreground">Bukaano La Daweeyay</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Adeeg Joogto Ah</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { Card, CardContent } from "@/components/ui/card";
import { Award, Shield, CheckCircle, FileCheck } from "lucide-react";

const QualitySection = () => {
  const certificates = [
    {
      icon: Award,
      title: "ISO 9001:2015",
      description: "Shahaadada caalamiga ah ee maamulka tayada adeegyada caafimaadka",
      year: "2023"
    },
    {
      icon: Shield,
      title: "Shahaado Wasaaradda Caafimaadka",
      description: "Oggolaansho rasmi ah oo ka timid Wasaaradda Caafimaadka",
      year: "2022"
    },
    {
      icon: CheckCircle,
      title: "JCI Accreditation",
      description: "Joint Commission International - Aqoonsi caalami ah",
      year: "2023"
    },
    {
      icon: FileCheck,
      title: "Shahaadada Tayada Adeegyada",
      description: "Shahaado ka muujinaysa heerka sare ee adeegayada",
      year: "2024"
    }
  ];

  const qualityPoints = [
    "Qalabka ugu casrisan ee caalamka",
    "Takhaatiir aqoon sare leh oo caalami ah",
    "Hab-maamuus casri ah oo ku saleysan tayada",
    "Nadaafad iyo amnaan joogto ah",
    "Daweyn degdeg ah oo tayo sare ah",
    "Hubinta bukaanka iyo xuquuqdiisa"
  ];

  return (
    <section id="quality" className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Tayada Iyo Shahaadooyinka
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Waxaan ku faanaa tayada sare ee adeegyadayada iyo shahaadooyinka 
            caalami ah ee aan ka helnay hay'adaha caalamiga ah
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {certificates.map((cert, index) => (
            <Card 
              key={index}
              className="hover-scale border-border bg-card transition-all duration-300 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <cert.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">{cert.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{cert.description}</p>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                  {cert.year}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-lg p-8 border border-border animate-fade-in">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Sababaha Aan Noqon Doonto Xulashadaada Ugu Fiican
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityPoints.map((point, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySection;

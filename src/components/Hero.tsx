import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/252907180055", "_blank");
  };

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-background" />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-flex items-center gap-2 bg-primary/10 px-6 py-2 rounded-full">
            <span className="text-3xl">⭐⭐⭐</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            SADEX XIDIGOD HOSPITAL
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Adeegyo Caafimaad oo Heer Sare ah
          </p>
          
          <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto">
            Waxaan bixinaa adeegyo caafimaad oo casri ah, takhaatiir khibrad leh, iyo 
            qalabkaugu casrisan. Caafimaadkaagu waa muhiimadayada koowaad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-8"
              onClick={handleWhatsAppClick}
            >
              <Phone className="mr-2" />
              Nala Soo Xiriir WhatsApp
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8"
              onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Arag Takhaatiirta
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

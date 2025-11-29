import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/252907180055", "_blank");
  };

  return (
    <footer className="bg-muted/50 border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              SADEX XIDIGOD HOSPITAL
            </h3>
            <p className="text-muted-foreground">
              Adeegyo caafimaad oo heer sare ah oo la isku halleeyo
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">Xiriir</h4>
            <div className="space-y-3">
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+252 907 180 055</span>
              </button>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-5 h-5" />
                <span>info@sadexhosbital.so</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Muqdisho, Soomaaliya</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">Saacadaha</h4>
            <div className="text-muted-foreground space-y-2">
              <p>Axad - Khamiis: 8:00 AM - 10:00 PM</p>
              <p>Jimce - Sabti: 8:00 AM - 8:00 PM</p>
              <p className="text-primary font-semibold mt-4">Degdeg 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 SADEX XIDIGOD HOSPITAL. Xuquuqda oo dhan way dhowran yihiin.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

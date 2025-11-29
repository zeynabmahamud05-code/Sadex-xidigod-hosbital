import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import hospitalLogo from "@/assets/hospital-logo.png";

interface NavigationProps {
  user: User | null;
}

const Navigation = ({ user }: NavigationProps) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Khalad",
        description: "Waa lagama bixin karo. Fadlan isku day mar kale.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Guul",
        description: "Si guul leh ayaad uga baxday.",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={hospitalLogo} alt="Sadex Xidigood Hospital Logo" className="w-14 h-14 object-contain" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              SADEX XIDIGOOD HOSPITAL
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
              Naga Ogow
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors font-medium">
              Adeegyada
            </a>
            <a href="#doctors" className="text-foreground hover:text-primary transition-colors font-medium">
              Takhaatiirta
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors font-medium">
              Faallooyinka
            </a>
            <a href="#quality" className="text-foreground hover:text-primary transition-colors font-medium">
              Tayada
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Nala Soo Xiriir
            </a>
            {user ? (
              <Button onClick={handleSignOut} variant="outline">
                Ka Bax
              </Button>
            ) : (
              <Link to="/auth">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  Gal
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-8">
                <a 
                  href="#about" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Naga Ogow
                </a>
                <a 
                  href="#services" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Adeegyada
                </a>
                <a 
                  href="#doctors" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Takhaatiirta
                </a>
                <a 
                  href="#testimonials" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Faallooyinka
                </a>
                <a 
                  href="#quality" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Tayada
                </a>
                <a 
                  href="#contact" 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Nala Soo Xiriir
                </a>
                <div className="pt-4 border-t border-border">
                  {user ? (
                    <Button onClick={handleSignOut} variant="outline" className="w-full">
                      Ka Bax
                    </Button>
                  ) : (
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                        Gal
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

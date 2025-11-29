import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingWhatsAppButton = () => {
  const handleClick = () => {
    window.open("https://wa.me/252907180055", "_blank");
  };

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform duration-300 z-50 bg-[#25D366] hover:bg-[#20BA5A]"
      aria-label="Nala soo xiriir WhatsApp"
    >
      <MessageCircle className="w-8 h-8 text-white" />
    </Button>
  );
};

export default FloatingWhatsAppButton;
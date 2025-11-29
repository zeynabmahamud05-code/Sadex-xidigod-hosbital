import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Magaca waa lama huraan" }).max(100),
  gender: z.enum(["male", "female"], { required_error: "Dooro jinsiyada" }),
  city: z.string().trim().min(1, { message: "Dooro magaalada" }),
  serviceNeeded: z.string().trim().min(1, { message: "Dooro adeegga aad u baahan tahay" }),
  message: z.string().trim().min(10, { message: "Farrinta waa inay ahaataa ugu yaraan 10 xaraf" }).max(1000),
  phone: z.string().trim().optional(),
});

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    city: "",
    serviceNeeded: "",
    message: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate form data
      const validated = contactSchema.parse(formData);
      
      setLoading(true);

      // Save to database
      const { error: dbError } = await supabase
        .from("contact_submissions")
        .insert({
          name: validated.name,
          gender: validated.gender,
          city: validated.city,
          service_needed: validated.serviceNeeded,
          message: validated.message,
          phone: validated.phone || null,
        });

      if (dbError) throw dbError;

      // Create WhatsApp message
      const whatsappMessage = encodeURIComponent(
        `*Fariinta Cusub ee Bukaan*\n\n` +
        `📝 *Magaca:* ${validated.name}\n` +
        `👤 *Jinsiyada:* ${validated.gender === 'male' ? 'Lab' : 'Haween'}\n` +
        `🏙️ *Magaalada:* ${validated.city}\n` +
        `🏥 *Adeegga:* ${validated.serviceNeeded}\n` +
        `📱 *Telefoon:* ${validated.phone || 'Lama siin'}\n` +
        `💬 *Farrinta:*\n${validated.message}`
      );

      // Open WhatsApp
      window.open(`https://wa.me/252907180055?text=${whatsappMessage}`, "_blank");

      // Reset form
      setFormData({
        name: "",
        gender: "",
        city: "",
        serviceNeeded: "",
        message: "",
        phone: "",
      });

      toast({
        title: "Guul!",
        description: "Farintaada waa la diray. WhatsApp ayaa la furayaa...",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Khalad",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        console.error("Error submitting form:", error);
        toast({
          title: "Khalad",
          description: "Wax khalad ah ayaa dhacay. Fadlan isku day mar kale.",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Nala Soo Xiriir
          </h2>
          <p className="text-muted-foreground text-lg">
            Buuxi foomkan si aad u hesho ballan ama macluumaad dheeraad ah
          </p>
        </div>

        <Card className="border-border/50 shadow-xl">
          <CardHeader>
            <CardTitle>Foomka Xiriirka</CardTitle>
            <CardDescription>
              Waxaan kula xidhiidhnaynaa isla marka aad dirto farintaada
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Magaca Bukaanka *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Gali magacaaga oo dhan"
                  required
                  maxLength={100}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefoonka (Ikhtiyaari)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+252 XX XXX XXXX"
                />
              </div>

              <div className="space-y-2">
                <Label>Jinsiyada *</Label>
                <RadioGroup
                  value={formData.gender}
                  onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  className="flex gap-4"
                  required
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="cursor-pointer">Lab</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="cursor-pointer">Haween</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">Magaalada *</Label>
                <Select
                  value={formData.city}
                  onValueChange={(value) => setFormData({ ...formData, city: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Dooro magaalada" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Muqdisho">Muqdisho</SelectItem>
                    <SelectItem value="Hargeysa">Hargeysa</SelectItem>
                    <SelectItem value="Boosaaso">Boosaaso</SelectItem>
                    <SelectItem value="Berbera">Berbera</SelectItem>
                    <SelectItem value="Kismayo">Kismayo</SelectItem>
                    <SelectItem value="Baydhabo">Baydhabo</SelectItem>
                    <SelectItem value="Garoowe">Garoowe</SelectItem>
                    <SelectItem value="Burco">Burco</SelectItem>
                    <SelectItem value="Beledweyne">Beledweyne</SelectItem>
                    <SelectItem value="Galkacyo">Galkacyo</SelectItem>
                    <SelectItem value="Marka">Marka</SelectItem>
                    <SelectItem value="Jawhar">Jawhar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">Adeegga aad u baahan tahay *</Label>
                <Select
                  value={formData.serviceNeeded}
                  onValueChange={(value) => setFormData({ ...formData, serviceNeeded: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Dooro adeegga" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Daryeelka Wadnaha">Daryeelka Wadnaha</SelectItem>
                    <SelectItem value="Qalab-dhirirka Guud">Qalab-dhirirka Guud</SelectItem>
                    <SelectItem value="Qalliinka Degdegga ah">Qalliinka Degdegga ah</SelectItem>
                    <SelectItem value="Daryeelka Carruurta">Daryeelka Carruurta</SelectItem>
                    <SelectItem value="Maskaxda iyo Dareemayaasha">Maskaxda iyo Dareemayaasha</SelectItem>
                    <SelectItem value="Daryeelka Indhaha">Daryeelka Indhaha</SelectItem>
                    <SelectItem value="Lafaha iyo Murqaha">Lafaha iyo Murqaha</SelectItem>
                    <SelectItem value="Kale">Kale</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Farrinta *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Sharaxaad kooban oo ku saabsan waxa aad u baahan tahay..."
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                />
                <p className="text-xs text-muted-foreground">
                  {formData.message.length}/1000 xaraf
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Diraya...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Dir WhatsApp
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
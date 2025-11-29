import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import ImageGenerator from "./ImageGenerator";
import { useToast } from "@/hooks/use-toast";

interface Staff {
  id: string;
  name: string;
  position: string;
  image_url: string;
}

const StaffSection = () => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleImageGenerated = async (staffId: string, imageUrl: string) => {
    try {
      const { error } = await supabase
        .from('staff')
        .update({ image_url: imageUrl })
        .eq('id', staffId);

      if (error) throw error;

      setStaff(staff.map(s => 
        s.id === staffId ? { ...s, image_url: imageUrl } : s
      ));
      
      setSelectedStaff(null);
      
      toast({
        title: "Guul!",
        description: "Sawirka waa la cusbooneysiiyay",
      });
    } catch (error: any) {
      toast({
        title: "Khalad",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const fetchStaff = async () => {
    const { data, error } = await supabase
      .from("staff")
      .select("*")
      .order("name");

    if (error) {
      console.error("Error fetching staff:", error);
    } else {
      setStaff(data || []);
    }
  };

  return (
    <section id="staff" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Shaqaalahayaga
          </h2>
          <p className="text-xl text-muted-foreground">
            Koox awood leh oo diyaar u ah inay ku adeegto
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {staff.map((member) => (
            <Card key={member.id} className="overflow-hidden hover-scale">
              <CardContent className="p-4">
                {selectedStaff === member.id && (
                  <div className="mb-4 p-4 bg-muted/50 border border-border rounded-lg">
                    <ImageGenerator
                      type="staff"
                      onImageGenerated={(imageUrl) => handleImageGenerated(member.id, imageUrl)}
                    />
                  </div>
                )}
                <div className="text-center">
                  <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                  <p className="text-secondary text-sm">{member.position}</p>
                  <button
                    onClick={() => setSelectedStaff(selectedStaff === member.id ? null : member.id)}
                    className="mt-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity"
                  >
                    {selectedStaff === member.id ? "Xir" : "Ku Dar Sawir"}
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffSection;

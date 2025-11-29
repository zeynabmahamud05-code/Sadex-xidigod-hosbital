import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Discount {
  id: string;
  title: string;
  description: string;
  discount_percentage: number;
  valid_until: string;
}

const DiscountsSection = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    const { data, error } = await supabase
      .from("discounts")
      .select("*")
      .gte("valid_until", new Date().toISOString())
      .order("discount_percentage", { ascending: false });

    if (error) {
      console.error("Error fetching discounts:", error);
    } else {
      setDiscounts(data || []);
    }
  };

  return (
    <section id="discounts" className="py-20 px-4 bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Discount-yada Maanta
          </h2>
          <p className="text-xl text-muted-foreground">
            Faa'iido gaar ah oo maanta lagu heli karo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {discounts.map((discount) => (
            <Card key={discount.id} className="border-2 border-secondary/20 hover:border-secondary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-lg px-4 py-1">
                    -{discount.discount_percentage}%
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">{discount.title}</h3>
                <p className="text-muted-foreground mb-4">{discount.description}</p>
                <p className="text-sm text-secondary font-semibold">
                  Wakhti: {new Date(discount.valid_until).toLocaleDateString("so-SO")}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscountsSection;

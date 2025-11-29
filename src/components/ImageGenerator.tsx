import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Wand2 } from "lucide-react";

interface ImageGeneratorProps {
  type: "doctor" | "staff";
  onImageGenerated: (imageUrl: string) => void;
}

const ImageGenerator = ({ type, onImageGenerated }: ImageGeneratorProps) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateImage = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Khalad",
        description: "Fadlan qor sharaxaad sawirka",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-image', {
        body: { prompt, type }
      });

      if (error) throw error;

      if (data?.imageUrl) {
        onImageGenerated(data.imageUrl);
        toast({
          title: "Guul!",
          description: "Sawirka si guul leh ayaa loo sameeyay",
        });
        setPrompt("");
      }
    } catch (error: any) {
      console.error('Error generating image:', error);
      toast({
        title: "Khalad",
        description: error.message || "Khalad ayaa dhacay markii la sameynayay sawirka",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <Input
        placeholder={`Sharax sawirka ${type === 'doctor' ? 'takhaatirka' : 'shaqaalaha'}...`}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && generateImage()}
        disabled={loading}
        className="flex-1"
      />
      <Button
        onClick={generateImage}
        disabled={loading}
        size="sm"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Waa la sameynayaa...
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4 mr-2" />
            Samee Sawir
          </>
        )}
      </Button>
    </div>
  );
};

export default ImageGenerator;

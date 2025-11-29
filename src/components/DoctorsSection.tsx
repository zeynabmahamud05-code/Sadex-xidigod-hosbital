import { Card, CardContent } from "@/components/ui/card";

const DoctorsSection = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. Mohamed Ali",
      specialty: "Takhaatiirka Wadnaha (Cardiology)",
      image_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mohamed",
    },
    {
      id: 2,
      name: "Dr. Fatima Nuur",
      specialty: "Takhaatiirka Maqaarka (Dermatology)",
      image_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",
    },
    {
      id: 3,
      name: "Dr. Yusuf Hassan",
      specialty: "Takhaatiirka Lafaha (Orthopedics)",
      image_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yusuf",
    },
    {
      id: 4,
      name: "Dr. Asha Osman",
      specialty: "Takhaatiirka Maskaxda (Neurology)",
      image_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Asha",
    },
  ];

  return (
    <section id="doctors" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Takhaatiirtayada Khibradda Leh
          </h2>
          <p className="text-muted-foreground text-lg">
            Koox takhaatiir ah oo khibrad sare leh oo diyaar u ah inay ku caawiyaan
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <Card key={doc.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="relative h-64 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <img
                    src={doc.image_url}
                    alt={doc.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="flex flex-col items-center justify-center h-full">
                            <div class="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                              <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                              </svg>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{doc.name}</h3>
                  <p className="text-muted-foreground">{doc.specialty}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;

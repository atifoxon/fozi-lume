import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Scissors, Hand, ArrowRight } from "lucide-react";

interface Service {
  id: string;
  icon: "esthetics" | "cosmetology" | "nails";
  title: string;
  description: string;
  features: string[];
}

const defaultServices: Service[] = [
  {
    id: "esthetics",
    icon: "esthetics",
    title: "Master Esthetics",
    description: "Transform your skin with customized facials, chemical peels, and advanced skincare treatments designed for your unique needs.",
    features: ["Custom Facials", "Chemical Peels", "Microdermabrasion", "LED Light Therapy"],
  },
  {
    id: "cosmetology",
    icon: "cosmetology",
    title: "Cosmetology",
    description: "From precision cuts to stunning color transformations, achieve the hair of your dreams with expert styling techniques.",
    features: ["Precision Cuts", "Color & Highlights", "Styling & Updos", "Hair Treatments"],
  },
  {
    id: "nails",
    icon: "nails",
    title: "Nail Artistry",
    description: "Express yourself through beautiful, long-lasting manicures and creative nail art that showcases your personal style.",
    features: ["Gel Manicures", "Nail Art Design", "Spa Pedicures", "Nail Extensions"],
  },
];

const iconMap = {
  esthetics: Sparkles,
  cosmetology: Scissors,
  nails: Hand,
};

interface ServicesSectionProps {
  services?: Service[];
}

export default function ServicesSection({ services = defaultServices }: ServicesSectionProps) {
  const handleLearnMore = (serviceId: string) => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-card/50" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4" data-testid="text-services-title">
            Expert Beauty Services
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-services-subtitle">
            Discover a complete range of professional beauty treatments tailored to enhance your natural radiance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className="group hover-elevate transition-all duration-300"
                data-testid={`card-service-${service.id}`}
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-xl" data-testid={`text-service-title-${service.id}`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground" data-testid={`text-service-desc-${service.id}`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm"
                        data-testid={`text-feature-${service.id}-${index}`}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className="group/btn mt-2 p-0"
                    onClick={() => handleLearnMore(service.id)}
                    data-testid={`button-learn-more-${service.id}`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

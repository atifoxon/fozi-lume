import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Award, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/female_esthetician_professional_headshot.png";

interface HeroSectionProps {
  name?: string;
  title?: string;
  subtitle?: string;
  credentials?: string[];
}

export default function HeroSection({
  name = "Jasmine Williams",
  title = "Master Esthetician & Beauty Artist",
  subtitle = "Transforming beauty through expert skincare, stunning hair styling, and artistic nail designs. Your journey to radiant confidence starts here.",
  credentials = ["Licensed Master Esthetician", "10+ Years Experience", "500+ Happy Clients"],
}: HeroSectionProps) {
  const handleBookClick = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServicesClick = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <Badge variant="secondary" className="mb-6" data-testid="badge-welcome">
              <Sparkles className="w-3 h-3 mr-1" />
              Welcome to Elegance Beauty
            </Badge>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4" data-testid="text-hero-name">
              {name}
            </h1>
            
            <p className="text-xl lg:text-2xl text-primary font-medium mb-6" data-testid="text-hero-title">
              {title}
            </p>
            
            <p className="text-muted-foreground text-lg max-w-lg mx-auto lg:mx-0 mb-8" data-testid="text-hero-subtitle">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button size="lg" onClick={handleBookClick} data-testid="button-hero-book">
                Book Your Consultation
              </Button>
              <Button size="lg" variant="outline" onClick={handleServicesClick} data-testid="button-hero-services">
                Explore Services
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {credentials.map((credential, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                  data-testid={`text-credential-${index}`}
                >
                  {index === 0 && <Award className="w-4 h-4 text-primary" />}
                  {index === 1 && <Clock className="w-4 h-4 text-primary" />}
                  {index === 2 && <Sparkles className="w-4 h-4 text-primary" />}
                  <span>{credential}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <img
                src={heroImage}
                alt={name}
                className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[32rem] object-cover rounded-2xl shadow-xl"
                data-testid="img-hero-portrait"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

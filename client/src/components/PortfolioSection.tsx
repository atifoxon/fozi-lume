import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X } from "lucide-react";
import nailArtImage from "@assets/generated_images/professional_nail_art_showcase.png";
import facialImage from "@assets/generated_images/facial_treatment_transformation.png";
import hairImage from "@assets/generated_images/professional_hair_styling_result.png";
import treatmentImage from "@assets/generated_images/esthetician_performing_treatment.png";

interface PortfolioItem {
  id: string;
  image: string;
  category: "esthetics" | "cosmetology" | "nails";
  title: string;
}

const defaultPortfolioItems: PortfolioItem[] = [
  { id: "1", image: facialImage, category: "esthetics", title: "Radiant Skin Transformation" },
  { id: "2", image: hairImage, category: "cosmetology", title: "Elegant Hair Styling" },
  { id: "3", image: nailArtImage, category: "nails", title: "Rose Gold Nail Art" },
  { id: "4", image: treatmentImage, category: "esthetics", title: "Luxury Facial Treatment" },
  { id: "5", image: facialImage, category: "esthetics", title: "Glow Restoration" },
  { id: "6", image: nailArtImage, category: "nails", title: "Classic Manicure" },
];

const categories = [
  { id: "all", label: "All Work" },
  { id: "esthetics", label: "Esthetics" },
  { id: "cosmetology", label: "Hair" },
  { id: "nails", label: "Nails" },
];

interface PortfolioSectionProps {
  items?: PortfolioItem[];
}

export default function PortfolioSection({ items = defaultPortfolioItems }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const filteredItems = activeFilter === "all"
    ? items
    : items.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-24" data-testid="section-portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4" data-testid="text-portfolio-title">
            My Portfolio
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-portfolio-subtitle">
            Browse through some of my recent work and transformations
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeFilter === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(category.id)}
              data-testid={`button-filter-${category.id}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div
                  className="group relative overflow-visible rounded-lg cursor-pointer hover-elevate"
                  onClick={() => setSelectedImage(item)}
                  data-testid={`card-portfolio-${item.id}`}
                >
                  <div className="aspect-square overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <Badge variant="secondary" className="mb-2">
                        {item.category === "esthetics" ? "Esthetics" : item.category === "cosmetology" ? "Hair" : "Nails"}
                      </Badge>
                      <p className="text-white font-medium">{item.title}</p>
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-3xl p-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto"
                />
                <div className="p-6">
                  <Badge variant="secondary" className="mb-2">
                    {item.category === "esthetics" ? "Esthetics" : item.category === "cosmetology" ? "Hair" : "Nails"}
                  </Badge>
                  <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}

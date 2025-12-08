import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  quote: string;
  initials: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Michelle R.",
    service: "Facial Treatment",
    rating: 5,
    quote: "Jasmine transformed my skin! After years of struggling with acne, her customized facial routine has given me the clear, glowing skin I always dreamed of.",
    initials: "MR",
  },
  {
    id: "2",
    name: "Sarah T.",
    service: "Hair Color & Styling",
    rating: 5,
    quote: "Best hair color I've ever had! Jasmine listened to exactly what I wanted and exceeded my expectations. I get compliments everywhere I go.",
    initials: "ST",
  },
  {
    id: "3",
    name: "Amanda K.",
    service: "Nail Art Design",
    rating: 5,
    quote: "The nail art is incredible! Every design is unique and lasts for weeks. Jasmine is a true artist who pays attention to every detail.",
    initials: "AK",
  },
  {
    id: "4",
    name: "Jennifer L.",
    service: "Master Esthetics",
    rating: 5,
    quote: "I've been seeing Jasmine for over two years. Her expertise in skincare is unmatched. My skin has never looked better at 45!",
    initials: "JL",
  },
  {
    id: "5",
    name: "Crystal M.",
    service: "Full Beauty Services",
    rating: 5,
    quote: "From facials to nails, Jasmine does it all perfectly. She's become my go-to for everything. The ambiance is relaxing and the results are amazing.",
    initials: "CM",
  },
  {
    id: "6",
    name: "Diana P.",
    service: "Bridal Styling",
    rating: 5,
    quote: "Jasmine did my bridal hair and makeup. I felt like a princess! She understood my vision perfectly and made my special day even more beautiful.",
    initials: "DP",
  },
];

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

export default function TestimonialsSection({ testimonials = defaultTestimonials }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="py-20 lg:py-24" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4" data-testid="text-testimonials-title">
            What My Clients Say
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-testimonials-subtitle">
            Real reviews from real clients who have experienced the transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative" data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                      data-testid={`icon-star-${testimonial.id}-${i}`}
                    />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6" data-testid={`text-quote-${testimonial.id}`}>
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm" data-testid={`text-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-service-${testimonial.id}`}>
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

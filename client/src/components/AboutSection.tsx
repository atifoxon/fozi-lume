import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, GraduationCap, Heart, Star } from "lucide-react";
import studioImage from "@assets/generated_images/elegant_spa_studio_interior.png";

interface Credential {
  icon: "award" | "education" | "heart" | "star";
  title: string;
  description: string;
}

const defaultCredentials: Credential[] = [
  { icon: "award", title: "Licensed Master Esthetician", description: "State-certified with advanced training" },
  { icon: "education", title: "Cosmetology Degree", description: "Accredited beauty school graduate" },
  { icon: "heart", title: "Nail Technician Certified", description: "Specialized nail artistry training" },
  { icon: "star", title: "Continuing Education", description: "100+ hours annual training" },
];

const iconMap = {
  award: Award,
  education: GraduationCap,
  heart: Heart,
  star: Star,
};

interface AboutSectionProps {
  name?: string;
  bio?: string;
  credentials?: Credential[];
}

export default function AboutSection({
  name = "Jasmine Williams",
  bio = "With over a decade of experience in the beauty industry, I've dedicated my career to helping clients discover and enhance their natural beauty. My journey began with a passion for skincare and has evolved into mastery across esthetics, cosmetology, and nail artistry. I believe that every person deserves to feel confident and radiant. My approach combines technical expertise with genuine care, ensuring each client receives personalized treatments that address their unique needs and goals. From transformative facials to stunning hair color and intricate nail designs, I bring artistry and precision to every service.",
  credentials = defaultCredentials,
}: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-24 bg-card/50" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <Badge variant="secondary" className="mb-4" data-testid="badge-about">
              About Me
            </Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6" data-testid="text-about-title">
              Meet {name}
            </h2>
            <div className="space-y-4 text-muted-foreground" data-testid="text-about-bio">
              {bio.split(". ").reduce((acc: string[][], sentence, index, arr) => {
                const currentParagraph = acc[acc.length - 1];
                if (currentParagraph && currentParagraph.length < 2) {
                  currentParagraph.push(sentence + (index < arr.length - 1 ? "." : ""));
                } else {
                  acc.push([sentence + (index < arr.length - 1 ? "." : "")]);
                }
                return acc;
              }, [[]]).map((paragraph, index) => (
                <p key={index}>{paragraph.join(" ")}</p>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {credentials.map((credential, index) => {
                const IconComponent = iconMap[credential.icon];
                return (
                  <Card key={index} className="bg-background" data-testid={`card-credential-${index}`}>
                    <CardContent className="p-4 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{credential.title}</h4>
                        <p className="text-xs text-muted-foreground">{credential.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-2xl" />
            <img
              src={studioImage}
              alt="Beauty studio"
              className="relative w-full aspect-video lg:aspect-[4/3] object-cover rounded-xl shadow-lg"
              data-testid="img-about-studio"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

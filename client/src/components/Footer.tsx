import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook, Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import brandIcon from "@assets/generated_images/minimalist_luxury_spa_icon_design.png";

interface FooterProps {
  brandName?: string;
}

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ brandName = "Elegance Beauty" }: FooterProps) {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // todo: remove mock functionality
    toast({
      title: "Subscribed!",
      description: "You'll receive beauty tips and updates in your inbox.",
    });
    setEmail("");
  };

  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={brandIcon}
                  alt="Brand Logo"
                  className="w-8 h-8 object-contain"
                />
                <span className="font-serif text-xl font-semibold">{brandName}</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-md mb-6" data-testid="text-footer-tagline">
                Transforming beauty through expert esthetics, cosmetology, and nail artistry.
                Your journey to radiant confidence starts here.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-sm">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" data-testid="button-newsletter-submit">
                  <Mail className="w-4 h-4" />
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2">
                Subscribe for beauty tips and exclusive updates
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <nav className="space-y-2">
                {quickLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-2 mb-4">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => console.log("Instagram clicked")}
                  data-testid="button-footer-instagram"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => console.log("Facebook clicked")}
                  data-testid="button-footer-facebook"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Follow for daily inspiration and behind-the-scenes content
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Licensed Master Esthetician</span>
            <span>Certified Cosmetologist</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

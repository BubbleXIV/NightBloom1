import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Shield, Star, Heart, Users, Crown, Music } from "lucide-react";

export default function Landing() {
  const { toast } = useToast();

  const handleLoginRedirect = () => {
    toast({
      title: "Redirecting to Login",
      description: "Taking you to the login page...",
    });
    setTimeout(() => {
      window.location.href = "/api/login";
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-screen relative">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center max-w-4xl mx-auto px-4">
            <h1 className="fantasy-heading text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text gold-gradient floating-animation">
              The Golden Chalice
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto">
              A legendary venue where heroes gather, tales are told, and memories are forged in the heart of Azeroth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="outline" 
                size="lg"
                className="glass-effect px-8 py-4 text-primary font-semibold hover:bg-primary hover:text-primary-foreground glow-effect"
                data-testid="button-view-services"
              >
                <Shield className="mr-2 h-5 w-5" />
                View Services
              </Button>
              <Button 
                size="lg"
                onClick={handleLoginRedirect}
                className="bg-primary text-primary-foreground px-8 py-4 font-semibold hover:bg-accent"
                data-testid="button-login"
              >
                <Users className="mr-2 h-5 w-5" />
                Enter Venue
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="fantasy-heading text-4xl md:text-5xl font-bold mb-6 text-primary">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From guild gatherings to epic celebrations, we provide unmatched hospitality for every occasion.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="text-primary text-4xl mb-4">
                <Users />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Guild Events</h3>
              <p className="text-muted-foreground mb-6">
                Host your guild meetings, celebrations, and ceremonial events in our grand hall with custom arrangements.
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                Learn More →
              </Button>
            </div>

            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="text-primary text-4xl mb-4">
                <Crown />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Royal Banquets</h3>
              <p className="text-muted-foreground mb-6">
                Exclusive dining experiences fit for nobility, featuring our finest delicacies and premium beverages.
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                Learn More →
              </Button>
            </div>

            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="text-primary text-4xl mb-4">
                <Music />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Entertainment</h3>
              <p className="text-muted-foreground mb-6">
                Live bard performances, storytelling nights, and magical entertainment to enchant your guests.
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                Learn More →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="fantasy-heading text-xl font-semibold mb-2">Protection</h3>
              <p className="text-muted-foreground text-sm">Safe haven for all travelers</p>
            </div>
            <div className="text-center">
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="fantasy-heading text-xl font-semibold mb-2">Quality</h3>
              <p className="text-muted-foreground text-sm">Premium ingredients and service</p>
            </div>
            <div className="text-center">
              <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="fantasy-heading text-xl font-semibold mb-2">Community</h3>
              <p className="text-muted-foreground text-sm">Where heroes become family</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

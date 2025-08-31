import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Users, Crown, Music, Calendar, Sparkles, Trophy } from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fantasy-heading text-5xl md:text-7xl font-bold mb-6 text-primary">
            Our Legendary Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, The Golden Chalice provides unmatched hospitality 
            and magical experiences for heroes of all realms.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Guild Events */}
            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 p-4 rounded-lg mr-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-3xl font-bold text-foreground">Guild Events</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-lg">
                Host your guild meetings, recruitment events, and ceremonial gatherings in our grand hall. 
                We provide custom arrangements to accommodate groups from intimate circles to massive raids.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Guild meeting spaces for 10-100 members
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Custom decorations and banners
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Ceremonial halls for special occasions
                </div>
              </div>
              <Button className="w-full" data-testid="button-guild-events">
                Book Guild Event
              </Button>
            </div>

            {/* Royal Banquets */}
            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 p-4 rounded-lg mr-4">
                  <Crown className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-3xl font-bold text-foreground">Royal Banquets</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-lg">
                Exclusive dining experiences fit for nobility. Our master chefs prepare legendary feasts 
                using the finest ingredients from across all realms.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Multi-course legendary meals
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Premium wine and ale pairings
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Dedicated service staff
                </div>
              </div>
              <Button className="w-full" data-testid="button-royal-banquets">
                Reserve Banquet
              </Button>
            </div>

            {/* Entertainment */}
            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 p-4 rounded-lg mr-4">
                  <Music className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-3xl font-bold text-foreground">Entertainment</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-lg">
                Live performances by renowned bards, storytelling nights, and magical entertainment 
                to enchant your guests and create unforgettable memories.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Live bard performances
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Epic storytelling sessions
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Magical light shows
                </div>
              </div>
              <Button className="w-full" data-testid="button-entertainment">
                Book Entertainment
              </Button>
            </div>

            {/* Private Events */}
            <div className="glass-effect p-8 rounded-xl hover-lift transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 p-4 rounded-lg mr-4">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-3xl font-bold text-foreground">Private Events</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-lg">
                Celebrate personal milestones, intimate gatherings, or special occasions 
                in our exclusive private chambers with personalized service.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Private dining rooms
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Customized menu options
                </div>
                <div className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Personal event coordinator
                </div>
              </div>
              <Button className="w-full" data-testid="button-private-events">
                Plan Private Event
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Special Offerings */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="fantasy-heading text-4xl font-bold mb-6 text-primary">Special Offerings</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beyond our core services, we provide unique experiences that set The Golden Chalice apart.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-xl font-semibold mb-3">Magical Enhancements</h3>
              <p className="text-muted-foreground">
                Enchanted ambiance with floating candles, mystical music, and atmospheric magic.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-xl font-semibold mb-3">Victory Celebrations</h3>
              <p className="text-muted-foreground">
                Special packages for raid completions, PvP victories, and major achievements.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-xl font-semibold mb-3">Cross-Realm Events</h3>
              <p className="text-muted-foreground">
                Coordinate gatherings for heroes from different realms and factions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="fantasy-heading text-4xl font-bold mb-6 text-primary">
            Ready to Host Your Legend?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contact our event coordinators to plan your perfect gathering at The Golden Chalice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" data-testid="button-contact">
              Contact Event Coordinator
            </Button>
            <Button variant="outline" size="lg" data-testid="button-view-availability">
              View Availability
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

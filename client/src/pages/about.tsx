import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Shield, Star, Heart, Clock, Award, MapPin } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fantasy-heading text-5xl md:text-7xl font-bold mb-6 text-primary">
            Our Legacy
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the rich history and enduring commitment to excellence that has made 
            The Golden Chalice a legendary destination for heroes across all realms.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="fantasy-heading text-4xl md:text-5xl font-bold mb-6 text-primary">
                A Tale of Hospitality
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Established in the early days of Azeroth, The Golden Chalice has served as a beacon 
                of hospitality for adventurers from all realms. What began as a humble tavern in 
                Stormwind City has grown into a legendary venue known throughout the lands.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our commitment to excellence and magical ambiance has made us the preferred gathering 
                place for guild celebrations, royal banquets, and intimate gatherings alike. Whether 
                you're a battle-weary warrior seeking respite or a mage in need of mystical refreshment, 
                our doors are always open to heroes of all kinds.
              </p>
              <div className="flex flex-wrap gap-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  <Clock className="w-4 h-4 mr-2" />
                  Est. Year 1
                </Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  <Award className="w-4 h-4 mr-2" />
                  500+ Guild Events
                </Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  <Star className="w-4 h-4 mr-2" />
                  Master Chef Certified
                </Badge>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="The Golden Chalice exterior" 
                className="rounded-xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="fantasy-heading text-4xl font-bold mb-6 text-primary">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These principles guide everything we do at The Golden Chalice, ensuring every guest 
              receives the legendary experience they deserve.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect p-8 rounded-xl text-center hover-lift transition-all duration-300">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Protection</h3>
              <p className="text-muted-foreground">
                The Golden Chalice serves as a safe haven for all travelers, regardless of faction 
                or allegiance. Here, all weapons are sheathed and all hearts are welcome.
              </p>
            </div>

            <div className="glass-effect p-8 rounded-xl text-center hover-lift transition-all duration-300">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Excellence</h3>
              <p className="text-muted-foreground">
                We source only the finest ingredients and employ master craftsmen to ensure every 
                meal, every drink, and every moment exceeds the highest expectations.
              </p>
            </div>

            <div className="glass-effect p-8 rounded-xl text-center hover-lift transition-all duration-300">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-foreground">Community</h3>
              <p className="text-muted-foreground">
                More than just a venue, The Golden Chalice is where heroes become family, 
                where stories are shared, and where lifelong bonds are forged.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-effect p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <MapPin className="h-8 w-8 text-primary mr-4" />
                <h3 className="fantasy-heading text-2xl font-bold text-foreground">Location</h3>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Stormwind City, Eastern Kingdoms
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Cathedral District, Grand Plaza
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Coordinates: /way 60.5 70.2
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Portal access from major cities
                </p>
              </div>
            </div>

            <div className="glass-effect p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <Clock className="h-8 w-8 text-primary mr-4" />
                <h3 className="fantasy-heading text-2xl font-bold text-foreground">Operating Hours</h3>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  24/7 Server Time
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Events by appointment
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Special holiday hours
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Cross-realm availability
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="fantasy-heading text-4xl font-bold mb-6 text-primary">Awards & Recognition</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Our dedication to excellence has been recognized by heroes and organizations across all realms.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Realm's Best Tavern</h4>
              <p className="text-sm text-muted-foreground">Stormwind Times, 2023</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Five Star Service</h4>
              <p className="text-sm text-muted-foreground">Guild Review Board</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Community Choice</h4>
              <p className="text-sm text-muted-foreground">Heroes' Alliance</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Safety Excellence</h4>
              <p className="text-sm text-muted-foreground">Realm Security Council</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

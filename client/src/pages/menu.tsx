import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { MenuCategory, MenuItem } from "@shared/schema";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MenuItemCard } from "@/components/menu/menu-item";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Utensils, Wine } from "lucide-react";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categories, isLoading: categoriesLoading } = useQuery<MenuCategory[]>({
    queryKey: ['/api/menu/categories'],
  });

  const { data: menuItems, isLoading: itemsLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu/items', selectedCategory].filter(Boolean),
  });

  const isLoading = categoriesLoading || itemsLoading;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fantasy-heading text-5xl md:text-7xl font-bold mb-6 text-primary">
            Legendary Menu
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Savor the finest delicacies from across the realms, prepared with magical precision 
            and served with honor by our master chefs.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              data-testid="category-all"
            >
              All Items
            </Button>
            {categories?.map((category: any) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading && (
            <div className="grid lg:grid-cols-2 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-effect p-6 rounded-xl">
                  <div className="flex gap-4">
                    <Skeleton className="w-24 h-24 rounded-lg bg-muted" />
                    <div className="flex-1">
                      <Skeleton className="h-6 w-3/4 mb-2 bg-muted" />
                      <Skeleton className="h-4 w-full mb-3 bg-muted" />
                      <Skeleton className="h-3 w-2/3 bg-muted" />
                    </div>
                    <Skeleton className="h-6 w-16 bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && menuItems && (
            <>
              {menuItems.length === 0 ? (
                <div className="text-center py-20">
                  <Utensils className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-muted-foreground">
                    No Menu Items Found
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedCategory 
                      ? "No items available in this category at the moment."
                      : "Our menu is currently being updated. Please check back soon."
                    }
                  </p>
                </div>
              ) : (
                <div className="grid lg:grid-cols-2 gap-8">
                  {menuItems.map((item: any) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Featured Sections */}
      {!selectedCategory && !isLoading && (
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Utensils className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-2xl font-bold mb-4 text-foreground">Legendary Cuisine</h3>
                <p className="text-muted-foreground">
                  Our master chefs combine traditional recipes with magical enhancements to create 
                  dishes that restore both body and spirit. Every meal is crafted with ingredients 
                  sourced from the finest suppliers across all realms.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wine className="h-8 w-8 text-primary" />
                </div>
                <h3 className="fantasy-heading text-2xl font-bold mb-4 text-foreground">Mystical Libations</h3>
                <p className="text-muted-foreground">
                  Our extensive collection of ales, wines, and magical beverages includes rare vintages 
                  and enchanted brews that enhance your abilities and provide unique effects. 
                  Each drink tells a story of its origin.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Utensils } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const ingredients = Array.isArray(item.ingredients) ? item.ingredients : [];

  return (
    <Card className="glass-effect hover-lift transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex gap-4">
          <Avatar className="w-24 h-24 rounded-lg">
            <AvatarImage 
              src={item.imageUrl || undefined} 
              alt={item.name}
              className="w-full h-full object-cover rounded-lg"
            />
            <AvatarFallback className="w-full h-full rounded-lg bg-muted flex items-center justify-center">
              <Utensils className="h-8 w-8 text-muted-foreground" />
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-2">
              <h3 className="fantasy-heading text-xl font-semibold text-foreground truncate">
                {item.name}
              </h3>
              {item.price && (
                <div className="text-right ml-4">
                  <span className="text-primary font-bold text-lg whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              )}
            </div>
            
            {item.description && (
              <p className="text-muted-foreground mb-3 text-sm line-clamp-2">
                {item.description}
              </p>
            )}
            
            {ingredients.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-primary">Ingredients:</p>
                <div className="flex flex-wrap gap-1">
                  {ingredients.map((ingredient, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary text-xs"
                    >
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

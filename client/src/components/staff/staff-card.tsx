import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, ChevronRight } from "lucide-react";
import type { Staff, AltCharacter } from "@shared/schema";

interface StaffCardProps {
  staff: Staff;
}

export function StaffCard({ staff }: StaffCardProps) {
  const [showAlts, setShowAlts] = useState(false);

  const { data: altCharacters, isLoading } = useQuery<AltCharacter[]>({
    queryKey: ['/api/staff', staff.id, 'alts'],
    enabled: showAlts,
  });

  const hasAlts = altCharacters && altCharacters.length > 0;

  return (
    <Card className="glass-effect hover-lift transition-all duration-300 group">
      <CardContent className="p-6">
        <div className="relative mb-6">
          <Avatar className="w-full h-64 rounded-lg">
            <AvatarImage 
              src={staff.imageUrl || undefined} 
              alt={staff.characterName}
              className="w-full h-full object-cover rounded-lg"
            />
            <AvatarFallback className="w-full h-full rounded-lg bg-muted flex items-center justify-center text-4xl">
              {staff.characterName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          
          {/* Alt Characters Indicator */}
          {hasAlts && (
            <div className="absolute top-4 right-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-primary/20 backdrop-blur-sm text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => setShowAlts(true)}
                    data-testid={`button-view-alts-${staff.id}`}
                  >
                    <Users className="h-4 w-4 mr-1" />
                    {altCharacters?.length || 0} Alts
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="fantasy-heading">
                      {staff.characterName}'s Alt Characters
                    </DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 max-h-96 overflow-y-auto custom-scrollbar">
                    {isLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      </div>
                    ) : hasAlts ? (
                      altCharacters.map((alt: any) => (
                        <div key={alt.id} className="flex gap-4 p-4 glass-effect rounded-lg">
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={alt.imageUrl || undefined} alt={alt.characterName} />
                            <AvatarFallback>{alt.characterName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="fantasy-heading text-lg font-semibold text-foreground">
                              {alt.characterName}
                            </h4>
                            <p className="text-primary font-medium mb-2">{alt.role}</p>
                            <p className="text-muted-foreground text-sm">{alt.bio}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        No alt characters found.
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <h3 className="fantasy-heading text-2xl font-semibold text-foreground">
              {staff.characterName}
            </h3>
            <Badge variant="secondary" className="bg-primary/10 text-primary mt-1">
              {staff.role}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-3">
            {staff.bio || "A dedicated member of The Golden Chalice staff."}
          </p>

          {hasAlts && (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full text-primary hover:text-accent group-hover:translate-x-1 transition-all"
                  onClick={() => setShowAlts(true)}
                  data-testid={`button-view-all-characters-${staff.id}`}
                >
                  View All Characters
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </DialogTrigger>
            </Dialog>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

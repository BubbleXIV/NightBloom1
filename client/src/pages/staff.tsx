import { useQuery } from "@tanstack/react-query";
import type { Staff } from "@shared/schema";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StaffCard } from "@/components/staff/staff-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function Staff() {
  const { data: staff, isLoading, error } = useQuery<Staff[]>({
    queryKey: ['/api/staff'],
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fantasy-heading text-5xl md:text-7xl font-bold mb-6 text-primary">
            Our Esteemed Staff
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the legendary heroes who bring The Golden Chalice to life with their dedication, 
            expertise, and unwavering commitment to hospitality.
          </p>
        </div>
      </section>

      {/* Staff Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-effect p-6 rounded-xl">
                  <Skeleton className="w-full h-64 mb-6 bg-muted" />
                  <Skeleton className="h-6 w-3/4 mb-2 bg-muted" />
                  <Skeleton className="h-4 w-1/2 mb-4 bg-muted" />
                  <Skeleton className="h-20 w-full bg-muted" />
                </div>
              ))}
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="max-w-2xl mx-auto">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Failed to load staff information. Please try again later.
              </AlertDescription>
            </Alert>
          )}

          {staff && (
            <>
              {staff.length === 0 ? (
                <div className="text-center py-20">
                  <h3 className="fantasy-heading text-2xl font-semibold mb-4 text-muted-foreground">
                    No Staff Members Found
                  </h3>
                  <p className="text-muted-foreground">
                    Our staff information is currently being updated. Please check back soon.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {staff.map((member: any) => (
                    <StaffCard key={member.id} staff={member} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

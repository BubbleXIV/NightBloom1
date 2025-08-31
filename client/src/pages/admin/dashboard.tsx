import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Page, Staff, MenuCategory } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Menu as MenuIcon, 
  Settings,
  UserCheck,
  Eye,
  EyeOff,
  Plus,
  BarChart3
} from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: pages, isLoading: pagesLoading } = useQuery<Page[]>({
    queryKey: ['/api/admin/pages'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: staff, isLoading: staffLoading } = useQuery<Staff[]>({
    queryKey: ['/api/admin/staff'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: menuCategories, isLoading: menuLoading } = useQuery<MenuCategory[]>({
    queryKey: ['/api/admin/menu/categories'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }

    if (!isLoading && isAuthenticated && !user?.isAdmin) {
      toast({
        title: "Access Denied",
        description: "Admin privileges required to access this area.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
      return;
    }
  }, [isAuthenticated, isLoading, user?.isAdmin, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return null;
  }

  const adminSections = [
    {
      title: "Page Editor",
      description: "Create and edit website pages with advanced page builder",
      icon: FileText,
      href: "/admin/pages",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Staff Manager",
      description: "Manage staff members and their alt characters",
      icon: Users,
      href: "/admin/staff",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Menu Manager",
      description: "Update menu items, categories, and ingredients",
      icon: MenuIcon,
      href: "/admin/menu",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Admin Users",
      description: "Manage administrator access and permissions",
      icon: UserCheck,
      href: "/admin/users",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="admin-header border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="fantasy-heading text-2xl font-bold text-primary">
                <span className="text-primary">⚜</span> The Golden Chalice
              </Link>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Admin Panel
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {user.firstName || 'Admin'}
              </span>
              <Link href="/">
                <Button variant="outline" size="sm" data-testid="button-back-to-site">
                  Back to Site
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="fantasy-heading text-4xl font-bold text-primary mb-2">
            Admin Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your venue's content, staff, and settings from this central hub.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pages</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {pagesLoading ? (
                  <Skeleton className="h-8 w-12 bg-muted" />
                ) : (
                  pages?.length || 0
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {pages?.filter((p: any) => p.isPublished).length || 0} published
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Staff Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {staffLoading ? (
                  <Skeleton className="h-8 w-12 bg-muted" />
                ) : (
                  staff?.length || 0
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {staff?.filter((s: any) => s.isVisible).length || 0} visible
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Menu Categories</CardTitle>
              <MenuIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {menuLoading ? (
                  <Skeleton className="h-8 w-12 bg-muted" />
                ) : (
                  menuCategories?.length || 0
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {menuCategories?.filter((c: any) => c.isVisible).length || 0} visible
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">Online</div>
              <p className="text-xs text-muted-foreground">All systems operational</p>
            </CardContent>
          </Card>
        </div>

        {/* Admin Sections */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
          {adminSections.map((section) => {
            const IconComponent = section.icon;
            return (
              <Link key={section.href} href={section.href}>
                <Card className="hover-lift transition-all duration-300 hover:border-primary cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${section.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${section.color}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="group-hover:text-primary transition-colors">
                          {section.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {section.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Pages</CardTitle>
            <CardDescription>
              Recently updated pages and their publish status
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pagesLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-48 bg-muted" />
                      <Skeleton className="h-3 w-32 bg-muted" />
                    </div>
                    <Skeleton className="h-6 w-16 bg-muted" />
                  </div>
                ))}
              </div>
            ) : pages && pages.length > 0 ? (
              <div className="space-y-4">
                {pages.slice(0, 5).map((page: any) => (
                  <div key={page.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{page.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Last updated: {new Date(page.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={page.isPublished ? "default" : "secondary"}>
                        {page.isPublished ? (
                          <>
                            <Eye className="h-3 w-3 mr-1" />
                            Published
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3 mr-1" />
                            Draft
                          </>
                        )}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No pages created yet</p>
                <Link href="/admin/pages">
                  <Button className="mt-2" data-testid="button-create-first-page">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Page
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

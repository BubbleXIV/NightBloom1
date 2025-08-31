import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import type { User } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ArrowLeft, 
  UserCheck, 
  Shield, 
  Crown,
  AlertTriangle,
  Search,
  Mail,
  Calendar
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function AdminUsers() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [searchTerm, setSearchTerm] = useState("");
  const [isPromoteDialogOpen, setIsPromoteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { data: users, isLoading: usersLoading, error } = useQuery<User[]>({
    queryKey: ['/api/admin/users'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  // Auth check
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

  const updateUserMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest('PUT', `/api/admin/users/${id}`, data);
      return response.json();
    },
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      setIsPromoteDialogOpen(false);
      setSelectedUser(null);
      toast({
        title: "User Updated",
        description: `${updatedUser.firstName || 'User'} has been ${updatedUser.isAdmin ? 'promoted to' : 'removed from'} admin.`,
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error Updating User",
        description: "Failed to update user permissions. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePromoteUser = (targetUser: any, makeAdmin: boolean) => {
    if (targetUser.id === user?.id && !makeAdmin) {
      toast({
        title: "Cannot Remove Own Admin",
        description: "You cannot remove admin privileges from your own account.",
        variant: "destructive",
      });
      return;
    }

    updateUserMutation.mutate({
      id: targetUser.id,
      data: { isAdmin: makeAdmin }
    });
  };

  const filteredUsers = users?.filter((u: any) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      u.firstName?.toLowerCase().includes(searchLower) ||
      u.lastName?.toLowerCase().includes(searchLower) ||
      u.email?.toLowerCase().includes(searchLower)
    );
  }) || [];

  const adminUsers = filteredUsers.filter((u: any) => u.isAdmin);
  const regularUsers = filteredUsers.filter((u: any) => !u.isAdmin);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin users...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="admin-header border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/admin" className="fantasy-heading text-xl font-bold text-primary flex items-center">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Admin Users
            </Link>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                  data-testid="input-search-users"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Warning Alert */}
        <Alert className="mb-8 border-orange-500/20 bg-orange-500/10">
          <AlertTriangle className="h-4 w-4 text-orange-500" />
          <AlertDescription className="text-orange-200">
            <strong>Admin Management:</strong> Be careful when managing admin privileges. 
            Ensure you always have at least one admin user with access to prevent lockout.
          </AlertDescription>
        </Alert>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredUsers.length}</div>
              <p className="text-xs text-muted-foreground">
                {users?.length || 0} total registered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Admin Users</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{adminUsers.length}</div>
              <p className="text-xs text-muted-foreground">
                With administrative access
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Regular Users</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{regularUsers.length}</div>
              <p className="text-xs text-muted-foreground">
                Standard user accounts
              </p>
            </CardContent>
          </Card>
        </div>

        {usersLoading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading users...</p>
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Failed to load users. This feature requires additional backend setup.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="space-y-8">
            {/* Admin Users Section */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="h-6 w-6 text-primary" />
                <h2 className="fantasy-heading text-2xl font-bold text-foreground">
                  Administrator Users
                </h2>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {adminUsers.length}
                </Badge>
              </div>

              {adminUsers.length > 0 ? (
                <div className="grid gap-4">
                  {adminUsers.map((adminUser: any) => (
                    <Card key={adminUser.id} className="glass-effect">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Avatar className="w-16 h-16">
                              <AvatarImage src={adminUser.profileImageUrl || undefined} alt={adminUser.firstName} />
                              <AvatarFallback>
                                {(adminUser.firstName?.[0] || adminUser.email?.[0] || 'A').toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-semibold text-foreground">
                                  {adminUser.firstName && adminUser.lastName 
                                    ? `${adminUser.firstName} ${adminUser.lastName}`
                                    : adminUser.firstName || adminUser.email || 'Unknown User'
                                  }
                                </h3>
                                <Badge className="bg-primary text-primary-foreground">
                                  <Crown className="h-3 w-3 mr-1" />
                                  Admin
                                </Badge>
                                {adminUser.id === user?.id && (
                                  <Badge variant="outline">You</Badge>
                                )}
                              </div>
                              
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                {adminUser.email && (
                                  <div className="flex items-center">
                                    <Mail className="h-3 w-3 mr-1" />
                                    {adminUser.email}
                                  </div>
                                )}
                                <div className="flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  Joined {new Date(adminUser.createdAt).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            {adminUser.id !== user?.id && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => setSelectedUser(adminUser)}
                                    data-testid={`button-manage-user-${adminUser.id}`}
                                  >
                                    Manage Access
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Manage Admin Access</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="flex items-center space-x-4">
                                      <Avatar>
                                        <AvatarImage src={adminUser.profileImageUrl || undefined} />
                                        <AvatarFallback>
                                          {(adminUser.firstName?.[0] || adminUser.email?.[0] || 'A').toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <h4 className="font-semibold">
                                          {adminUser.firstName && adminUser.lastName 
                                            ? `${adminUser.firstName} ${adminUser.lastName}`
                                            : adminUser.firstName || adminUser.email || 'Unknown User'
                                          }
                                        </h4>
                                        <p className="text-sm text-muted-foreground">{adminUser.email}</p>
                                      </div>
                                    </div>
                                    
                                    <Alert className="border-orange-500/20 bg-orange-500/10">
                                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                                      <AlertDescription className="text-orange-200">
                                        Removing admin access will prevent this user from accessing 
                                        the admin panel and making changes to the website.
                                      </AlertDescription>
                                    </Alert>

                                    <div className="flex justify-end space-x-4">
                                      <Button variant="outline" onClick={() => setIsPromoteDialogOpen(false)}>
                                        Cancel
                                      </Button>
                                      <Button 
                                        variant="destructive"
                                        onClick={() => handlePromoteUser(adminUser, false)}
                                        data-testid={`button-remove-admin-${adminUser.id}`}
                                      >
                                        Remove Admin Access
                                      </Button>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="glass-effect">
                  <CardContent className="p-8 text-center">
                    <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No other admin users found.</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Regular Users Section */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <UserCheck className="h-6 w-6 text-muted-foreground" />
                <h2 className="fantasy-heading text-2xl font-bold text-foreground">
                  Regular Users
                </h2>
                <Badge variant="outline">{regularUsers.length}</Badge>
              </div>

              {regularUsers.length > 0 ? (
                <div className="grid gap-4">
                  {regularUsers.slice(0, 10).map((regularUser: any) => (
                    <Card key={regularUser.id} className="glass-effect">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={regularUser.profileImageUrl || undefined} alt={regularUser.firstName} />
                              <AvatarFallback>
                                {(regularUser.firstName?.[0] || regularUser.email?.[0] || 'U').toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">
                                {regularUser.firstName && regularUser.lastName 
                                  ? `${regularUser.firstName} ${regularUser.lastName}`
                                  : regularUser.firstName || regularUser.email || 'Unknown User'
                                }
                              </h3>
                              
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                {regularUser.email && (
                                  <div className="flex items-center">
                                    <Mail className="h-3 w-3 mr-1" />
                                    {regularUser.email}
                                  </div>
                                )}
                                <div className="flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  Joined {new Date(regularUser.createdAt).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          </div>

                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedUser(regularUser)}
                                data-testid={`button-promote-user-${regularUser.id}`}
                              >
                                <Crown className="h-4 w-4 mr-2" />
                                Make Admin
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Promote to Administrator</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                  <Avatar>
                                    <AvatarImage src={regularUser.profileImageUrl || undefined} />
                                    <AvatarFallback>
                                      {(regularUser.firstName?.[0] || regularUser.email?.[0] || 'U').toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <h4 className="font-semibold">
                                      {regularUser.firstName && regularUser.lastName 
                                        ? `${regularUser.firstName} ${regularUser.lastName}`
                                        : regularUser.firstName || regularUser.email || 'Unknown User'
                                      }
                                    </h4>
                                    <p className="text-sm text-muted-foreground">{regularUser.email}</p>
                                  </div>
                                </div>
                                
                                <Alert>
                                  <Shield className="h-4 w-4" />
                                  <AlertDescription>
                                    This will grant full administrative access including the ability to:
                                    <ul className="list-disc list-inside mt-2 space-y-1">
                                      <li>Edit website pages and content</li>
                                      <li>Manage staff and menu items</li>
                                      <li>Promote or demote other users</li>
                                      <li>Access all admin features</li>
                                    </ul>
                                  </AlertDescription>
                                </Alert>

                                <div className="flex justify-end space-x-4">
                                  <Button variant="outline" onClick={() => setIsPromoteDialogOpen(false)}>
                                    Cancel
                                  </Button>
                                  <Button 
                                    onClick={() => handlePromoteUser(regularUser, true)}
                                    data-testid={`button-confirm-promote-${regularUser.id}`}
                                  >
                                    <Crown className="h-4 w-4 mr-2" />
                                    Grant Admin Access
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {regularUsers.length > 10 && (
                    <Card className="glass-effect">
                      <CardContent className="p-6 text-center">
                        <p className="text-muted-foreground">
                          Showing first 10 users. Use search to find specific users.
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <Card className="glass-effect">
                  <CardContent className="p-8 text-center">
                    <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      {searchTerm ? "No users found matching your search." : "No regular users found."}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Instructions */}
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="fantasy-heading text-lg text-primary">
                  How Admin Management Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Adding Admins:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Users must first create an account by logging in</li>
                      <li>Find them in the "Regular Users" section</li>
                      <li>Click "Make Admin" to grant privileges</li>
                      <li>They'll have immediate access to all admin features</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Managing Admins:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>View all current administrators in the top section</li>
                      <li>Remove admin access using "Manage Access"</li>
                      <li>Cannot remove your own admin privileges</li>
                      <li>Always ensure at least one admin exists</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

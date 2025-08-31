import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Staff, AltCharacter } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ImageUpload } from "@/components/ui/image-upload";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { 
  Plus, 
  Edit, 
  Trash2, 
  ArrowLeft, 
  Users, 
  GripVertical,
  Eye,
  EyeOff
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function StaffManager() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAltDialogOpen, setIsAltDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [selectedStaffForAlts, setSelectedStaffForAlts] = useState<Staff | null>(null);

  const { data: staff, isLoading: staffLoading } = useQuery<Staff[]>({
    queryKey: ['/api/admin/staff'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: altCharacters, isLoading: altsLoading } = useQuery<AltCharacter[]>({
    queryKey: ['/api/staff', selectedStaffForAlts?.id, 'alts'],
    enabled: !!selectedStaffForAlts,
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

  const createStaffMutation = useMutation({
    mutationFn: async (staffData: any) => {
      const response = await apiRequest('POST', '/api/admin/staff', staffData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/staff'] });
      setIsAddDialogOpen(false);
      toast({
        title: "Staff Added",
        description: "New staff member has been added successfully.",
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
        title: "Error Adding Staff",
        description: "Failed to add staff member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateStaffMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest('PUT', `/api/admin/staff/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/staff'] });
      setIsEditDialogOpen(false);
      setEditingStaff(null);
      toast({
        title: "Staff Updated",
        description: "Staff member has been updated successfully.",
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
        title: "Error Updating Staff",
        description: "Failed to update staff member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteStaffMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/admin/staff/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/staff'] });
      toast({
        title: "Staff Deleted",
        description: "Staff member has been deleted successfully.",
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
        title: "Error Deleting Staff",
        description: "Failed to delete staff member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const createAltMutation = useMutation({
    mutationFn: async ({ staffId, data }: { staffId: string; data: any }) => {
      const response = await apiRequest('POST', `/api/admin/staff/${staffId}/alts`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/staff', selectedStaffForAlts?.id, 'alts'] });
      toast({
        title: "Alt Character Added",
        description: "Alt character has been added successfully.",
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
        title: "Error Adding Alt",
        description: "Failed to add alt character. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteAltMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/admin/alts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/staff', selectedStaffForAlts?.id, 'alts'] });
      toast({
        title: "Alt Character Deleted",
        description: "Alt character has been deleted successfully.",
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
        title: "Error Deleting Alt",
        description: "Failed to delete alt character. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDragEnd = (result: any) => {
    if (!result.destination || !staff) return;

    const items = Array.from(staff);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update display order for all affected items
    items.forEach((item: any, index) => {
      if (item.displayOrder !== index) {
        updateStaffMutation.mutate({
          id: item.id,
          data: { displayOrder: index }
        });
      }
    });
  };

  const handleStaffSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const staffData = {
      characterName: formData.get('characterName'),
      role: formData.get('role'),
      bio: formData.get('bio'),
      imageUrl: formData.get('imageUrl'),
      isVisible: formData.get('isVisible') === 'on',
      displayOrder: staff?.length || 0,
    };

    if (editingStaff) {
      updateStaffMutation.mutate({ id: editingStaff.id, data: staffData });
    } else {
      createStaffMutation.mutate(staffData);
    }
  };

  const handleAltSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const altData = {
      characterName: formData.get('characterName'),
      role: formData.get('role'),
      bio: formData.get('bio'),
      imageUrl: formData.get('imageUrl'),
    };

    createAltMutation.mutate({ 
      staffId: selectedStaffForAlts.id, 
      data: altData 
    });

    e.currentTarget.reset();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading staff manager...</p>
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
              Staff Manager
            </Link>
            <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-staff">
              <Plus className="mr-2 h-4 w-4" />
              Add Staff Member
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {staffLoading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading staff members...</p>
          </div>
        ) : staff && staff.length > 0 ? (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="staff-list">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                  {staff.map((member: any, index: number) => (
                    <Draggable key={member.id} draggableId={member.id} index={index}>
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`glass-effect transition-all duration-200 ${
                            snapshot.isDragging ? 'opacity-50 rotate-2' : ''
                          }`}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div
                                  {...provided.dragHandleProps}
                                  className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
                                >
                                  <GripVertical className="h-5 w-5" />
                                </div>
                                
                                <Avatar className="w-16 h-16">
                                  <AvatarImage src={member.imageUrl || undefined} alt={member.characterName} />
                                  <AvatarFallback>{member.characterName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h3 className="fantasy-heading text-xl font-semibold text-foreground">
                                      {member.characterName}
                                    </h3>
                                    <Badge variant={member.isVisible ? "default" : "secondary"}>
                                      {member.isVisible ? (
                                        <>
                                          <Eye className="h-3 w-3 mr-1" />
                                          Visible
                                        </>
                                      ) : (
                                        <>
                                          <EyeOff className="h-3 w-3 mr-1" />
                                          Hidden
                                        </>
                                      )}
                                    </Badge>
                                  </div>
                                  <p className="text-primary font-medium mb-2">{member.role}</p>
                                  <p className="text-muted-foreground text-sm line-clamp-2">
                                    {member.bio || "No biography provided."}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Dialog 
                                  open={isAltDialogOpen && selectedStaffForAlts?.id === member.id} 
                                  onOpenChange={(open) => {
                                    setIsAltDialogOpen(open);
                                    if (open) {
                                      setSelectedStaffForAlts(member);
                                    } else {
                                      setSelectedStaffForAlts(null);
                                    }
                                  }}
                                >
                                  <DialogTrigger asChild>
                                    <Button 
                                      variant="outline" 
                                      size="sm"
                                      data-testid={`button-manage-alts-${member.id}`}
                                    >
                                      <Users className="h-4 w-4 mr-2" />
                                      Alts
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                      <DialogTitle className="fantasy-heading">
                                        Manage Alt Characters for {member.characterName}
                                      </DialogTitle>
                                    </DialogHeader>
                                    
                                    <div className="space-y-6">
                                      {/* Add Alt Form */}
                                      <form onSubmit={handleAltSubmit} className="space-y-4 p-4 bg-muted rounded-lg">
                                        <h4 className="font-semibold">Add New Alt Character</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                          <div>
                                            <Label htmlFor="alt-name">Character Name</Label>
                                            <Input id="alt-name" name="characterName" required />
                                          </div>
                                          <div>
                                            <Label htmlFor="alt-role">Role</Label>
                                            <Input id="alt-role" name="role" required />
                                          </div>
                                        </div>
                                        <div>
                                          <Label htmlFor="alt-bio">Bio</Label>
                                          <Textarea id="alt-bio" name="bio" rows={2} />
                                        </div>
                                        <div>
                                          <Label>Character Portrait</Label>
                                          <ImageUpload
                                            onImageSelect={({ url }) => {
                                              const input = document.createElement('input');
                                              input.type = 'hidden';
                                              input.name = 'imageUrl';
                                              input.value = url;
                                              document.querySelector('#alt-bio')?.parentNode?.appendChild(input);
                                            }}
                                          />
                                        </div>
                                        <Button type="submit" className="w-full">
                                          Add Alt Character
                                        </Button>
                                      </form>

                                      {/* Existing Alts */}
                                      <div className="space-y-4">
                                        <h4 className="font-semibold">Existing Alt Characters</h4>
                                        {altsLoading ? (
                                          <div className="text-center py-4">
                                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                                          </div>
                                        ) : altCharacters && altCharacters.length > 0 ? (
                                          altCharacters.map((alt: any) => (
                                            <div key={alt.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                                              <div className="flex items-center space-x-3">
                                                <Avatar className="w-12 h-12">
                                                  <AvatarImage src={alt.imageUrl || undefined} alt={alt.characterName} />
                                                  <AvatarFallback>{alt.characterName.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                  <h5 className="font-semibold">{alt.characterName}</h5>
                                                  <p className="text-sm text-primary">{alt.role}</p>
                                                  <p className="text-xs text-muted-foreground">{alt.bio}</p>
                                                </div>
                                              </div>
                                              <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => deleteAltMutation.mutate(alt.id)}
                                                data-testid={`button-delete-alt-${alt.id}`}
                                              >
                                                <Trash2 className="h-4 w-4" />
                                              </Button>
                                            </div>
                                          ))
                                        ) : (
                                          <p className="text-center text-muted-foreground py-4">
                                            No alt characters added yet.
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>

                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    setEditingStaff(member);
                                    setIsEditDialogOpen(true);
                                  }}
                                  data-testid={`button-edit-staff-${member.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => deleteStaffMutation.mutate(member.id)}
                                  data-testid={`button-delete-staff-${member.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        ) : (
          <div className="text-center py-20">
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Staff Members</h3>
            <p className="text-muted-foreground mb-4">
              Start building your team by adding your first staff member.
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-first-staff">
              <Plus className="mr-2 h-4 w-4" />
              Add First Staff Member
            </Button>
          </div>
        )}
      </div>

      {/* Add/Edit Staff Dialog */}
      <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddDialogOpen(false);
          setIsEditDialogOpen(false);
          setEditingStaff(null);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleStaffSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="staff-name">Character Name</Label>
                <Input 
                  id="staff-name" 
                  name="characterName" 
                  defaultValue={editingStaff?.characterName}
                  required 
                  data-testid="input-staff-name"
                />
              </div>
              <div>
                <Label htmlFor="staff-role">Role</Label>
                <Input 
                  id="staff-role" 
                  name="role" 
                  defaultValue={editingStaff?.role}
                  required 
                  data-testid="input-staff-role"
                />
              </div>
            </div>

            <div>
              <Label>Character Portrait</Label>
              <ImageUpload
                currentImage={editingStaff?.imageUrl}
                onImageSelect={({ url }) => {
                  const input = document.createElement('input');
                  input.type = 'hidden';
                  input.name = 'imageUrl';
                  input.value = url;
                  document.querySelector('#staff-bio')?.parentNode?.appendChild(input);
                }}
              />
            </div>

            <div>
              <Label htmlFor="staff-bio">Biography</Label>
              <Textarea 
                id="staff-bio" 
                name="bio" 
                defaultValue={editingStaff?.bio}
                rows={4} 
                data-testid="textarea-staff-bio"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="staff-visible">Visible on Website</Label>
              <Switch 
                id="staff-visible" 
                name="isVisible" 
                defaultChecked={editingStaff?.isVisible ?? true}
                data-testid="switch-staff-visible"
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                  setIsAddDialogOpen(false);
                  setIsEditDialogOpen(false);
                  setEditingStaff(null);
                }}
                data-testid="button-cancel-staff"
              >
                Cancel
              </Button>
              <Button type="submit" data-testid="button-save-staff">
                {editingStaff ? 'Update Staff Member' : 'Add Staff Member'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

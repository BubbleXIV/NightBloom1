import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import type { MenuCategory, MenuItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageUpload } from "@/components/ui/image-upload";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { 
  Plus, 
  Edit, 
  Trash2, 
  ArrowLeft, 
  Utensils, 
  GripVertical,
  Eye,
  EyeOff,
  Tags,
  Package
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function MenuManager() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("items");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isAddCategoryDialogOpen, setIsAddCategoryDialogOpen] = useState(false);
  const [isAddItemDialogOpen, setIsAddItemDialogOpen] = useState(false);
  const [isEditCategoryDialogOpen, setIsEditCategoryDialogOpen] = useState(false);
  const [isEditItemDialogOpen, setIsEditItemDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [ingredientInput, setIngredientInput] = useState("");
  const [itemIngredients, setItemIngredients] = useState<string[]>([]);

  const { data: categories, isLoading: categoriesLoading } = useQuery<MenuCategory[]>({
    queryKey: ['/api/admin/menu/categories'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: menuItems, isLoading: itemsLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/admin/menu/items', selectedCategory].filter(Boolean),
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

  // Reset ingredients when editing item changes
  useEffect(() => {
    if (editingItem) {
      const ingredients = Array.isArray(editingItem.ingredients) ? editingItem.ingredients : [];
      setItemIngredients(ingredients);
    } else {
      setItemIngredients([]);
    }
  }, [editingItem]);

  const createCategoryMutation = useMutation({
    mutationFn: async (categoryData: any) => {
      const response = await apiRequest('POST', '/api/admin/menu/categories', categoryData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/categories'] });
      setIsAddCategoryDialogOpen(false);
      toast({
        title: "Category Added",
        description: "New menu category has been added successfully.",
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
        title: "Error Adding Category",
        description: "Failed to add menu category. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest('PUT', `/api/admin/menu/categories/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/categories'] });
      setIsEditCategoryDialogOpen(false);
      setEditingCategory(null);
      toast({
        title: "Category Updated",
        description: "Menu category has been updated successfully.",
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
        title: "Error Updating Category",
        description: "Failed to update menu category. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/admin/menu/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/categories'] });
      toast({
        title: "Category Deleted",
        description: "Menu category has been deleted successfully.",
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
        title: "Error Deleting Category",
        description: "Failed to delete menu category. Please try again.",
        variant: "destructive",
      });
    },
  });

  const createItemMutation = useMutation({
    mutationFn: async (itemData: any) => {
      const response = await apiRequest('POST', '/api/admin/menu/items', itemData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/items'] });
      setIsAddItemDialogOpen(false);
      setItemIngredients([]);
      toast({
        title: "Menu Item Added",
        description: "New menu item has been added successfully.",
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
        title: "Error Adding Item",
        description: "Failed to add menu item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest('PUT', `/api/admin/menu/items/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/items'] });
      setIsEditItemDialogOpen(false);
      setEditingItem(null);
      setItemIngredients([]);
      toast({
        title: "Menu Item Updated",
        description: "Menu item has been updated successfully.",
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
        title: "Error Updating Item",
        description: "Failed to update menu item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/admin/menu/items/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/menu/items'] });
      toast({
        title: "Menu Item Deleted",
        description: "Menu item has been deleted successfully.",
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
        title: "Error Deleting Item",
        description: "Failed to delete menu item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCategorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const categoryData = {
      name: formData.get('name'),
      isVisible: formData.get('isVisible') === 'on',
      displayOrder: categories?.length || 0,
    };

    if (editingCategory) {
      updateCategoryMutation.mutate({ id: editingCategory.id, data: categoryData });
    } else {
      createCategoryMutation.mutate(categoryData);
    }
  };

  const handleItemSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const itemData = {
      categoryId: formData.get('categoryId'),
      name: formData.get('name'),
      description: formData.get('description'),
      price: formData.get('price'),
      imageUrl: formData.get('imageUrl'),
      ingredients: itemIngredients,
      isVisible: formData.get('isVisible') === 'on',
      displayOrder: menuItems?.length || 0,
    };

    if (editingItem) {
      updateItemMutation.mutate({ id: editingItem.id, data: itemData });
    } else {
      createItemMutation.mutate(itemData);
    }
  };

  const addIngredient = useCallback(() => {
    if (ingredientInput.trim() && !itemIngredients.includes(ingredientInput.trim())) {
      setItemIngredients(prev => [...prev, ingredientInput.trim()]);
      setIngredientInput("");
    }
  }, [ingredientInput, itemIngredients]);

  const removeIngredient = useCallback((index: number) => {
    setItemIngredients(prev => prev.filter((_, i) => i !== index));
  }, []);

  const handleCategoryDragEnd = (result: any) => {
    if (!result.destination || !categories) return;

    const items = Array.from(categories);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update display order for all affected items
    items.forEach((item: any, index) => {
      if (item.displayOrder !== index) {
        updateCategoryMutation.mutate({
          id: item.id,
          data: { displayOrder: index }
        });
      }
    });
  };

  const handleItemDragEnd = (result: any) => {
    if (!result.destination || !menuItems) return;

    const items = Array.from(menuItems);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update display order for all affected items
    items.forEach((item: any, index) => {
      if (item.displayOrder !== index) {
        updateItemMutation.mutate({
          id: item.id,
          data: { displayOrder: index }
        });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading menu manager...</p>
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
              Menu Manager
            </Link>
            <div className="flex items-center space-x-4">
              <Select value={selectedCategory || ""} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48" data-testid="select-category-filter">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Categories</SelectItem>
                  {categories?.map((category: any) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button 
                onClick={() => setIsAddItemDialogOpen(true)} 
                disabled={!categories || categories.length === 0}
                data-testid="button-add-menu-item"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Menu Item
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="items" data-testid="tab-menu-items">
              <Utensils className="h-4 w-4 mr-2" />
              Menu Items
            </TabsTrigger>
            <TabsTrigger value="categories" data-testid="tab-categories">
              <Package className="h-4 w-4 mr-2" />
              Categories
            </TabsTrigger>
          </TabsList>

          {/* Menu Items Tab */}
          <TabsContent value="items" className="space-y-6">
            {itemsLoading ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading menu items...</p>
              </div>
            ) : menuItems && menuItems.length > 0 ? (
              <DragDropContext onDragEnd={handleItemDragEnd}>
                <Droppable droppableId="menu-items">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                      {menuItems.map((item: any, index: number) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`glass-effect transition-all duration-200 ${
                                snapshot.isDragging ? 'opacity-50 rotate-1' : ''
                              }`}
                            >
                              <CardContent className="p-6">
                                <div className="flex gap-6">
                                  <div
                                    {...provided.dragHandleProps}
                                    className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground mt-2"
                                  >
                                    <GripVertical className="h-5 w-5" />
                                  </div>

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
                                  
                                  <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                      <div>
                                        <h3 className="fantasy-heading text-xl font-semibold text-foreground">
                                          {item.name}
                                        </h3>
                                        <div className="flex items-center space-x-2 mt-1">
                                          <Badge variant="outline" className="text-xs">
                                            {categories?.find((c: any) => c.id === item.categoryId)?.name || 'Uncategorized'}
                                          </Badge>
                                          <Badge variant={item.isVisible ? "default" : "secondary"}>
                                            {item.isVisible ? (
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
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        {item.price && (
                                          <span className="text-primary font-bold text-lg">
                                            {item.price}
                                          </span>
                                        )}
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => {
                                            setEditingItem(item);
                                            setIsEditItemDialogOpen(true);
                                          }}
                                          data-testid={`button-edit-item-${item.id}`}
                                        >
                                          <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                          variant="destructive"
                                          size="sm"
                                          onClick={() => deleteItemMutation.mutate(item.id)}
                                          data-testid={`button-delete-item-${item.id}`}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                    
                                    {item.description && (
                                      <p className="text-muted-foreground mb-3 text-sm">
                                        {item.description}
                                      </p>
                                    )}
                                    
                                    {item.ingredients && Array.isArray(item.ingredients) && item.ingredients.length > 0 && (
                                      <div className="flex flex-wrap gap-2">
                                        {item.ingredients.map((ingredient: string, index: number) => (
                                          <Badge 
                                            key={index} 
                                            variant="secondary" 
                                            className="bg-primary/10 text-primary text-xs"
                                          >
                                            {ingredient}
                                          </Badge>
                                        ))}
                                      </div>
                                    )}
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
                <Utensils className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Menu Items</h3>
                <p className="text-muted-foreground mb-4">
                  {selectedCategory 
                    ? "No items found in this category."
                    : categories && categories.length > 0 
                      ? "Start building your menu by adding your first item."
                      : "Create a category first, then add menu items."
                  }
                </p>
                {categories && categories.length > 0 && (
                  <Button onClick={() => setIsAddItemDialogOpen(true)} data-testid="button-add-first-item">
                    <Plus className="mr-2 h-4 w-4" />
                    Add First Menu Item
                  </Button>
                )}
              </div>
            )}
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="fantasy-heading text-2xl font-bold text-foreground">Menu Categories</h2>
              <Button onClick={() => setIsAddCategoryDialogOpen(true)} data-testid="button-add-category">
                <Plus className="mr-2 h-4 w-4" />
                Add Category
              </Button>
            </div>

            {categoriesLoading ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading categories...</p>
              </div>
            ) : categories && categories.length > 0 ? (
              <DragDropContext onDragEnd={handleCategoryDragEnd}>
                <Droppable droppableId="categories">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categories.map((category: any, index: number) => (
                        <Draggable key={category.id} draggableId={category.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`glass-effect transition-all duration-200 ${
                                snapshot.isDragging ? 'opacity-50 rotate-2' : ''
                              }`}
                            >
                              <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div
                                      {...provided.dragHandleProps}
                                      className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
                                    >
                                      <GripVertical className="h-4 w-4" />
                                    </div>
                                    <CardTitle className="fantasy-heading text-lg">
                                      {category.name}
                                    </CardTitle>
                                  </div>
                                  <Badge variant={category.isVisible ? "default" : "secondary"}>
                                    {category.isVisible ? (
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
                              </CardHeader>
                              <CardContent className="pt-0">
                                <div className="flex justify-between items-center">
                                  <p className="text-sm text-muted-foreground">
                                    Order: {category.displayOrder}
                                  </p>
                                  <div className="flex space-x-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        setEditingCategory(category);
                                        setIsEditCategoryDialogOpen(true);
                                      }}
                                      data-testid={`button-edit-category-${category.id}`}
                                    >
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="destructive"
                                      size="sm"
                                      onClick={() => deleteCategoryMutation.mutate(category.id)}
                                      data-testid={`button-delete-category-${category.id}`}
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
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Categories</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first menu category to organize your items.
                </p>
                <Button onClick={() => setIsAddCategoryDialogOpen(true)} data-testid="button-add-first-category">
                  <Plus className="mr-2 h-4 w-4" />
                  Add First Category
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Add/Edit Category Dialog */}
      <Dialog open={isAddCategoryDialogOpen || isEditCategoryDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddCategoryDialogOpen(false);
          setIsEditCategoryDialogOpen(false);
          setEditingCategory(null);
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCategory ? 'Edit Category' : 'Add Menu Category'}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleCategorySubmit} className="space-y-4">
            <div>
              <Label htmlFor="category-name">Category Name</Label>
              <Input 
                id="category-name" 
                name="name" 
                defaultValue={editingCategory?.name}
                required 
                data-testid="input-category-name"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="category-visible">Visible on Website</Label>
              <Switch 
                id="category-visible" 
                name="isVisible" 
                defaultChecked={editingCategory?.isVisible ?? true}
                data-testid="switch-category-visible"
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                  setIsAddCategoryDialogOpen(false);
                  setIsEditCategoryDialogOpen(false);
                  setEditingCategory(null);
                }}
                data-testid="button-cancel-category"
              >
                Cancel
              </Button>
              <Button type="submit" data-testid="button-save-category">
                {editingCategory ? 'Update Category' : 'Add Category'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Menu Item Dialog */}
      <Dialog open={isAddItemDialogOpen || isEditItemDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddItemDialogOpen(false);
          setIsEditItemDialogOpen(false);
          setEditingItem(null);
          setItemIngredients([]);
          setIngredientInput("");
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto custom-scrollbar">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleItemSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="item-name">Item Name</Label>
                <Input 
                  id="item-name" 
                  name="name" 
                  defaultValue={editingItem?.name}
                  required 
                  data-testid="input-item-name"
                />
              </div>
              <div>
                <Label htmlFor="item-price">Price</Label>
                <Input 
                  id="item-price" 
                  name="price" 
                  defaultValue={editingItem?.price}
                  placeholder="25g"
                  data-testid="input-item-price"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="item-category">Category</Label>
              <Select name="categoryId" defaultValue={editingItem?.categoryId || selectedCategory || ""} required>
                <SelectTrigger data-testid="select-item-category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((category: any) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Item Image</Label>
              <ImageUpload
                currentImage={editingItem?.imageUrl}
                onImageSelect={({ url }) => {
                  const input = document.createElement('input');
                  input.type = 'hidden';
                  input.name = 'imageUrl';
                  input.value = url;
                  document.querySelector('#item-description')?.parentNode?.appendChild(input);
                }}
              />
            </div>

            <div>
              <Label htmlFor="item-description">Description</Label>
              <Textarea 
                id="item-description" 
                name="description" 
                defaultValue={editingItem?.description}
                rows={3} 
                data-testid="textarea-item-description"
              />
            </div>

            {/* Ingredients Management */}
            <div>
              <Label>Ingredients</Label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    value={ingredientInput}
                    onChange={(e) => setIngredientInput(e.target.value)}
                    placeholder="Add an ingredient..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addIngredient();
                      }
                    }}
                    data-testid="input-add-ingredient"
                  />
                  <Button type="button" onClick={addIngredient} data-testid="button-add-ingredient">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                
                {itemIngredients.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {itemIngredients.map((ingredient, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="bg-primary/10 text-primary cursor-pointer hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => removeIngredient(index)}
                        data-testid={`ingredient-${index}`}
                      >
                        {ingredient}
                        <span className="ml-1">×</span>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="item-visible">Visible on Website</Label>
              <Switch 
                id="item-visible" 
                name="isVisible" 
                defaultChecked={editingItem?.isVisible ?? true}
                data-testid="switch-item-visible"
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                  setIsAddItemDialogOpen(false);
                  setIsEditItemDialogOpen(false);
                  setEditingItem(null);
                  setItemIngredients([]);
                  setIngredientInput("");
                }}
                data-testid="button-cancel-item"
              >
                Cancel
              </Button>
              <Button type="submit" data-testid="button-save-item">
                {editingItem ? 'Update Menu Item' : 'Add Menu Item'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Page } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ElementLibrary } from "@/components/admin/element-library";
import { PageBuilder } from "@/components/admin/page-builder";
import { PropertiesPanel } from "@/components/admin/properties-panel";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Plus, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { AnyPageElement } from "@/types/page-builder";
import { nanoid } from 'nanoid';

export default function PageEditor() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [pageElements, setPageElements] = useState<AnyPageElement[]>([]);
  const [pageProperties, setPageProperties] = useState({
    title: '',
    slug: '',
    metaDescription: '',
    isPublished: false,
    showInNavigation: true,
    navigationOrder: 0,
  });
  const [isNewPageDialogOpen, setIsNewPageDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { data: pages, isLoading: pagesLoading } = useQuery<Page[]>({
    queryKey: ['/api/admin/pages'],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const selectedPage = pages?.find((p: any) => p.id === selectedPageId);

  // Load page data when selected
  useEffect(() => {
    if (selectedPage) {
      setPageProperties({
        title: selectedPage.title,
        slug: selectedPage.slug,
        metaDescription: selectedPage.metaDescription || '',
        isPublished: selectedPage.isPublished,
        showInNavigation: selectedPage.showInNavigation,
        navigationOrder: selectedPage.navigationOrder,
      });
      
      const content = Array.isArray(selectedPage.content) ? selectedPage.content : [];
      setPageElements(content);
    }
  }, [selectedPage]);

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

  const createPageMutation = useMutation({
    mutationFn: async (pageData: any) => {
      const response = await apiRequest('POST', '/api/admin/pages', pageData);
      return response.json();
    },
    onSuccess: (newPage) => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pages'] });
      setSelectedPageId(newPage.id);
      setIsNewPageDialogOpen(false);
      toast({
        title: "Page Created",
        description: "New page has been created successfully.",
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
        title: "Error Creating Page",
        description: "Failed to create new page. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updatePageMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest('PUT', `/api/admin/pages/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pages'] });
      toast({
        title: "Page Saved",
        description: "Page has been saved successfully.",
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
        title: "Error Saving Page",
        description: "Failed to save page. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSavePage = useCallback(async () => {
    if (!selectedPageId) return;

    setIsSaving(true);
    try {
      await updatePageMutation.mutateAsync({
        id: selectedPageId,
        data: {
          ...pageProperties,
          content: pageElements,
        },
      });
    } finally {
      setIsSaving(false);
    }
  }, [selectedPageId, pageProperties, pageElements, updatePageMutation]);

  const handleCreateNewPage = useCallback(async (data: any) => {
    await createPageMutation.mutateAsync({
      ...data,
      content: [],
      navigationOrder: pages?.length || 0,
    });
  }, [createPageMutation, pages?.length]);

  const handleElementSelect = useCallback((elementType: string) => {
    const newElement: AnyPageElement = {
      id: nanoid(),
      type: elementType as any,
      content: getDefaultContent(elementType),
      styles: {
        alignment: 'left',
        margin: '16px',
        padding: '16px',
      },
      order: pageElements.length,
    };

    setPageElements(prev => [...prev, newElement]);
    setSelectedElementId(newElement.id);
  }, [pageElements.length]);

  const getDefaultContent = (elementType: string) => {
    switch (elementType) {
      case 'header':
        return { text: 'New Header', level: 2 };
      case 'text':
        return { text: 'New text content...', richText: false };
      case 'image':
        return { src: '', alt: '', caption: '' };
      case 'button':
        return { text: 'Click Me', href: '', variant: 'primary', size: 'md' };
      case 'divider':
        return { style: 'solid', color: '#d1d5db', thickness: '1px' };
      case 'list':
        return { items: ['Item 1', 'Item 2'], ordered: false };
      case 'columns':
        return { 
          columns: [
            { id: nanoid(), content: [], width: '1fr' },
            { id: nanoid(), content: [], width: '1fr' }
          ]
        };
      default:
        return {};
    }
  };

  const handleElementUpdate = useCallback((elementId: string, updates: Partial<AnyPageElement>) => {
    setPageElements(prev => 
      prev.map(el => el.id === elementId ? { ...el, ...updates } : el)
    );
  }, []);

  const handleElementDelete = useCallback((elementId: string) => {
    setPageElements(prev => prev.filter(el => el.id !== elementId));
    if (selectedElementId === elementId) {
      setSelectedElementId(null);
    }
  }, [selectedElementId]);

  const handleElementsReorder = useCallback((newElements: AnyPageElement[]) => {
    setPageElements(newElements);
  }, []);

  const selectedElement = pageElements.find(el => el.id === selectedElementId) || null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading page editor...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex h-full bg-background">
      {/* Sidebar */}
      <div className="admin-sidebar w-64 flex-shrink-0 border-r border-border overflow-y-auto custom-scrollbar">
        <div className="p-6 border-b border-border">
          <Link href="/admin" className="fantasy-heading text-xl font-bold text-primary flex items-center">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Page Editor
          </Link>
        </div>

        {/* Page Selection */}
        <div className="p-4 border-b border-border">
          <div className="flex justify-between items-center mb-4">
            <Label className="text-sm font-medium">Select Page</Label>
            <Dialog open={isNewPageDialogOpen} onOpenChange={setIsNewPageDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" data-testid="button-new-page">
                  <Plus className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Page</DialogTitle>
                </DialogHeader>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  handleCreateNewPage({
                    title: formData.get('title'),
                    slug: formData.get('slug'),
                    metaDescription: formData.get('metaDescription'),
                    isPublished: false,
                    showInNavigation: true,
                  });
                }} className="space-y-4">
                  <div>
                    <Label htmlFor="new-title">Page Title</Label>
                    <Input id="new-title" name="title" required data-testid="input-new-page-title" />
                  </div>
                  <div>
                    <Label htmlFor="new-slug">URL Slug</Label>
                    <Input id="new-slug" name="slug" placeholder="/my-page" required data-testid="input-new-page-slug" />
                  </div>
                  <div>
                    <Label htmlFor="new-meta">Meta Description</Label>
                    <Textarea id="new-meta" name="metaDescription" placeholder="Page description for SEO..." data-testid="textarea-new-page-meta" />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-create-page">
                    Create Page
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Select value={selectedPageId || ""} onValueChange={setSelectedPageId}>
            <SelectTrigger data-testid="select-page">
              <SelectValue placeholder="Choose a page to edit" />
            </SelectTrigger>
            <SelectContent>
              {pages?.map((page: any) => (
                <SelectItem key={page.id} value={page.id}>
                  <div className="flex items-center justify-between w-full">
                    <span>{page.title}</span>
                    <Badge variant={page.isPublished ? "default" : "secondary"} className="ml-2">
                      {page.isPublished ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Page Properties */}
        {selectedPageId && (
          <div className="p-4 space-y-4">
            <div>
              <Label htmlFor="page-title">Page Title</Label>
              <Input
                id="page-title"
                value={pageProperties.title}
                onChange={(e) => setPageProperties(prev => ({ ...prev, title: e.target.value }))}
                data-testid="input-page-title"
              />
            </div>

            <div>
              <Label htmlFor="page-slug">URL Slug</Label>
              <Input
                id="page-slug"
                value={pageProperties.slug}
                onChange={(e) => setPageProperties(prev => ({ ...prev, slug: e.target.value }))}
                data-testid="input-page-slug"
              />
            </div>

            <div>
              <Label htmlFor="page-meta">Meta Description</Label>
              <Textarea
                id="page-meta"
                value={pageProperties.metaDescription}
                onChange={(e) => setPageProperties(prev => ({ ...prev, metaDescription: e.target.value }))}
                rows={3}
                data-testid="textarea-page-meta"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="page-published">Published</Label>
              <Switch
                id="page-published"
                checked={pageProperties.isPublished}
                onCheckedChange={(checked) => setPageProperties(prev => ({ ...prev, isPublished: checked }))}
                data-testid="switch-page-published"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="page-nav">Show in Navigation</Label>
              <Switch
                id="page-nav"
                checked={pageProperties.showInNavigation}
                onCheckedChange={(checked) => setPageProperties(prev => ({ ...prev, showInNavigation: checked }))}
                data-testid="switch-page-navigation"
              />
            </div>

            <div>
              <Label htmlFor="nav-order">Navigation Order</Label>
              <Input
                id="nav-order"
                type="number"
                value={pageProperties.navigationOrder}
                onChange={(e) => setPageProperties(prev => ({ ...prev, navigationOrder: parseInt(e.target.value) || 0 }))}
                data-testid="input-navigation-order"
              />
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="admin-header h-16 border-b border-border flex items-center justify-between px-6">
          <h1 className="mono-font text-xl font-semibold text-foreground">
            {selectedPage ? `Editing: ${selectedPage.title}` : 'Page Editor'}
          </h1>
          <div className="flex items-center space-x-4">
            <Button
              onClick={handleSavePage}
              disabled={!selectedPageId || isSaving}
              data-testid="button-save-page"
            >
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </header>

        {/* Editor Content */}
        <div className="flex-1 flex">
          {selectedPageId ? (
            <>
              <ElementLibrary onElementSelect={handleElementSelect} />
              <PageBuilder
                elements={pageElements}
                selectedElementId={selectedElementId}
                onElementSelect={setSelectedElementId}
                onElementUpdate={handleElementUpdate}
                onElementDelete={handleElementDelete}
                onElementsReorder={handleElementsReorder}
                onAddElement={() => handleElementSelect('text')}
              />
              <PropertiesPanel
                selectedElement={selectedElement}
                onElementUpdate={handleElementUpdate}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Select a Page to Edit</h3>
                <p className="text-muted-foreground mb-4">
                  Choose an existing page from the sidebar or create a new one.
                </p>
                <Button onClick={() => setIsNewPageDialogOpen(true)} data-testid="button-create-new-page">
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Page
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

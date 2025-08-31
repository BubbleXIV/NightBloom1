import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ImageUpload } from "@/components/ui/image-upload";
import { 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Bold,
  Italic,
  Underline,
  Strikethrough
} from "lucide-react";
import type { AnyPageElement } from "@/types/page-builder";

interface PropertiesPanelProps {
  selectedElement: AnyPageElement | null;
  onElementUpdate: (elementId: string, updates: Partial<AnyPageElement>) => void;
}

export function PropertiesPanel({ selectedElement, onElementUpdate }: PropertiesPanelProps) {
  const [colorInputs, setColorInputs] = useState({
    textColor: selectedElement?.styles?.color || '#000000',
    backgroundColor: selectedElement?.styles?.backgroundColor || '#ffffff',
  });

  if (!selectedElement) {
    return (
      <div className="w-80 bg-muted border-l border-border p-4">
        <div className="text-center text-muted-foreground">
          <p>Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const updateStyles = (styleUpdates: Partial<AnyPageElement['styles']>) => {
    onElementUpdate(selectedElement.id, {
      styles: { ...selectedElement.styles, ...styleUpdates }
    });
  };

  const updateContent = (contentUpdates: Partial<AnyPageElement['content']>) => {
    onElementUpdate(selectedElement.id, {
      content: { ...selectedElement.content, ...contentUpdates }
    });
  };

  return (
    <div className="w-80 bg-muted border-l border-border">
      <div className="p-4 border-b border-border">
        <h3 className="mono-font font-semibold text-foreground">Element Properties</h3>
      </div>
      
      <ScrollArea className="flex-1 h-[calc(100vh-200px)]">
        <div className="p-4 space-y-6">
          {/* Content Properties */}
          <div>
            <Label className="text-sm font-medium text-muted-foreground mb-3 block">Content</Label>
            
            {selectedElement.type === 'header' && (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="header-text">Header Text</Label>
                  <Input
                    id="header-text"
                    value={selectedElement.content.text || ''}
                    onChange={(e) => updateContent({ text: e.target.value })}
                    data-testid="input-header-text"
                  />
                </div>
                <div>
                  <Label htmlFor="header-level">Header Level</Label>
                  <Select 
                    value={selectedElement.content.level?.toString() || '1'}
                    onValueChange={(value) => updateContent({ level: parseInt(value) as 1|2|3|4|5|6 })}
                  >
                    <SelectTrigger data-testid="select-header-level">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">H1 - Largest</SelectItem>
                      <SelectItem value="2">H2 - Large</SelectItem>
                      <SelectItem value="3">H3 - Medium</SelectItem>
                      <SelectItem value="4">H4 - Small</SelectItem>
                      <SelectItem value="5">H5 - Smaller</SelectItem>
                      <SelectItem value="6">H6 - Smallest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {selectedElement.type === 'text' && (
              <div>
                <Label htmlFor="text-content">Text Content</Label>
                <Textarea
                  id="text-content"
                  value={selectedElement.content.text || ''}
                  onChange={(e) => updateContent({ text: e.target.value })}
                  rows={4}
                  data-testid="textarea-text-content"
                />
              </div>
            )}

            {selectedElement.type === 'image' && (
              <div className="space-y-3">
                <div>
                  <Label>Image Source</Label>
                  <ImageUpload
                    currentImage={selectedElement.content.src}
                    onImageSelect={({ url }) => updateContent({ src: url })}
                  />
                </div>
                <div>
                  <Label htmlFor="image-alt">Alt Text</Label>
                  <Input
                    id="image-alt"
                    value={selectedElement.content.alt || ''}
                    onChange={(e) => updateContent({ alt: e.target.value })}
                    placeholder="Describe the image..."
                    data-testid="input-image-alt"
                  />
                </div>
                <div>
                  <Label htmlFor="image-caption">Caption (Optional)</Label>
                  <Input
                    id="image-caption"
                    value={selectedElement.content.caption || ''}
                    onChange={(e) => updateContent({ caption: e.target.value })}
                    placeholder="Image caption..."
                    data-testid="input-image-caption"
                  />
                </div>
              </div>
            )}

            {selectedElement.type === 'button' && (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="button-text">Button Text</Label>
                  <Input
                    id="button-text"
                    value={selectedElement.content.text || ''}
                    onChange={(e) => updateContent({ text: e.target.value })}
                    data-testid="input-button-text"
                  />
                </div>
                <div>
                  <Label htmlFor="button-href">Link URL (Optional)</Label>
                  <Input
                    id="button-href"
                    value={selectedElement.content.href || ''}
                    onChange={(e) => updateContent({ href: e.target.value })}
                    placeholder="https://..."
                    data-testid="input-button-href"
                  />
                </div>
                <div>
                  <Label htmlFor="button-variant">Button Style</Label>
                  <Select 
                    value={selectedElement.content.variant || 'primary'}
                    onValueChange={(value) => updateContent({ variant: value as any })}
                  >
                    <SelectTrigger data-testid="select-button-variant">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">Primary</SelectItem>
                      <SelectItem value="secondary">Secondary</SelectItem>
                      <SelectItem value="outline">Outline</SelectItem>
                      <SelectItem value="ghost">Ghost</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Alignment Controls */}
          <div>
            <Label className="block text-sm font-medium text-muted-foreground mb-3">Alignment</Label>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={selectedElement.styles?.alignment === 'left' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateStyles({ alignment: 'left' })}
                data-testid="align-left"
              >
                <AlignLeft className="h-4 w-4" />
              </Button>
              <Button
                variant={selectedElement.styles?.alignment === 'center' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateStyles({ alignment: 'center' })}
                data-testid="align-center"
              >
                <AlignCenter className="h-4 w-4" />
              </Button>
              <Button
                variant={selectedElement.styles?.alignment === 'right' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateStyles({ alignment: 'right' })}
                data-testid="align-right"
              >
                <AlignRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator />

          {/* Typography Controls */}
          <div>
            <Label className="block text-sm font-medium text-muted-foreground mb-3">Typography</Label>
            <div className="space-y-3">
              <div>
                <Label htmlFor="font-family">Font Family</Label>
                <Select 
                  value={selectedElement.styles?.fontFamily || 'var(--font-sans)'}
                  onValueChange={(value) => updateStyles({ fontFamily: value })}
                >
                  <SelectTrigger data-testid="select-font-family">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="var(--font-serif)">Cinzel (Heading)</SelectItem>
                    <SelectItem value="var(--font-sans)">Inter (Body)</SelectItem>
                    <SelectItem value="var(--font-mono)">JetBrains Mono</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateStyles({ 
                    fontWeight: selectedElement.styles?.fontWeight === 'bold' ? 'normal' : 'bold' 
                  })}
                  data-testid="toggle-bold"
                >
                  <Bold className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateStyles({ 
                    fontStyle: selectedElement.styles?.fontStyle === 'italic' ? 'normal' : 'italic' 
                  })}
                  data-testid="toggle-italic"
                >
                  <Italic className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateStyles({ 
                    textDecoration: selectedElement.styles?.textDecoration === 'underline' ? 'none' : 'underline' 
                  })}
                  data-testid="toggle-underline"
                >
                  <Underline className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateStyles({ 
                    textDecoration: selectedElement.styles?.textDecoration === 'line-through' ? 'none' : 'line-through' 
                  })}
                  data-testid="toggle-strikethrough"
                >
                  <Strikethrough className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* Color Controls */}
          <div>
            <Label className="block text-sm font-medium text-muted-foreground mb-3">Colors</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="text-color" className="text-sm">Text Color</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="text-color"
                    type="color"
                    value={colorInputs.textColor}
                    onChange={(e) => {
                      setColorInputs(prev => ({ ...prev, textColor: e.target.value }));
                      updateStyles({ color: e.target.value });
                    }}
                    className="w-8 h-8 rounded border border-border cursor-pointer"
                    data-testid="color-text"
                  />
                  <Input
                    value={colorInputs.textColor}
                    onChange={(e) => {
                      setColorInputs(prev => ({ ...prev, textColor: e.target.value }));
                      updateStyles({ color: e.target.value });
                    }}
                    className="w-20 text-xs"
                    data-testid="input-text-color"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="bg-color" className="text-sm">Background</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="bg-color"
                    type="color"
                    value={colorInputs.backgroundColor}
                    onChange={(e) => {
                      setColorInputs(prev => ({ ...prev, backgroundColor: e.target.value }));
                      updateStyles({ backgroundColor: e.target.value });
                    }}
                    className="w-8 h-8 rounded border border-border cursor-pointer"
                    data-testid="color-background"
                  />
                  <Input
                    value={colorInputs.backgroundColor}
                    onChange={(e) => {
                      setColorInputs(prev => ({ ...prev, backgroundColor: e.target.value }));
                      updateStyles({ backgroundColor: e.target.value });
                    }}
                    className="w-20 text-xs"
                    data-testid="input-background-color"
                  />
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Spacing Controls */}
          <div>
            <Label className="block text-sm font-medium text-muted-foreground mb-3">Spacing</Label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="margin" className="text-xs">Margin</Label>
                <Input
                  id="margin"
                  type="text"
                  value={selectedElement.styles?.margin || '16px'}
                  onChange={(e) => updateStyles({ margin: e.target.value })}
                  placeholder="16px"
                  className="text-sm"
                  data-testid="input-margin"
                />
              </div>
              <div>
                <Label htmlFor="padding" className="text-xs">Padding</Label>
                <Input
                  id="padding"
                  type="text"
                  value={selectedElement.styles?.padding || '24px'}
                  onChange={(e) => updateStyles({ padding: e.target.value })}
                  placeholder="24px"
                  className="text-sm"
                  data-testid="input-padding"
                />
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

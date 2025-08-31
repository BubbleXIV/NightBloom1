import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Type, 
  Heading1, 
  Image, 
  Columns, 
  List, 
  Minus, 
  MousePointer, 
  Play,
  Palette,
  Layout
} from "lucide-react";

interface ElementLibraryProps {
  onElementSelect: (elementType: string) => void;
}

export function ElementLibrary({ onElementSelect }: ElementLibraryProps) {
  const elements = [
    { type: 'header', icon: Heading1, label: 'Header' },
    { type: 'text', icon: Type, label: 'Text' },
    { type: 'image', icon: Image, label: 'Image' },
    { type: 'columns', icon: Columns, label: 'Columns' },
    { type: 'list', icon: List, label: 'List' },
    { type: 'divider', icon: Minus, label: 'Divider' },
    { type: 'button', icon: MousePointer, label: 'Button' },
    { type: 'video', icon: Play, label: 'Video' },
  ];

  return (
    <div className="w-80 bg-muted border-r border-border">
      <div className="p-4 border-b border-border">
        <h3 className="mono-font font-semibold text-foreground mb-4">Page Elements</h3>
        
        <div className="grid grid-cols-2 gap-2">
          {elements.map((element) => {
            const IconComponent = element.icon;
            return (
              <Button
                key={element.type}
                variant="outline"
                className="p-3 h-auto flex-col space-y-2 hover:border-primary transition-colors"
                onClick={() => onElementSelect(element.type)}
                data-testid={`element-${element.type}`}
              >
                <IconComponent className="h-5 w-5 text-primary" />
                <span className="text-xs">{element.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <h4 className="mono-font font-semibold text-foreground mb-4">Layout Templates</h4>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => onElementSelect('hero-section')}
              data-testid="template-hero"
            >
              <Layout className="h-4 w-4 mr-2 text-primary" />
              Hero Section
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => onElementSelect('feature-grid')}
              data-testid="template-features"
            >
              <Columns className="h-4 w-4 mr-2 text-primary" />
              Feature Grid
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => onElementSelect('content-section')}
              data-testid="template-content"
            >
              <Type className="h-4 w-4 mr-2 text-primary" />
              Content Section
            </Button>
          </div>

          <h4 className="mono-font font-semibold text-foreground mb-4 mt-6">Style Presets</h4>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => onElementSelect('fantasy-card')}
              data-testid="preset-fantasy-card"
            >
              <Palette className="h-4 w-4 mr-2 text-primary" />
              Fantasy Card
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => onElementSelect('glass-panel')}
              data-testid="preset-glass-panel"
            >
              <Palette className="h-4 w-4 mr-2 text-primary" />
              Glass Panel
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

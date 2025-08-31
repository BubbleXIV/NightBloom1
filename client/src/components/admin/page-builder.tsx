import { useState, useCallback } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Plus, GripVertical } from "lucide-react";
import type { AnyPageElement } from "@/types/page-builder";

interface PageBuilderProps {
  elements: AnyPageElement[];
  selectedElementId: string | null;
  onElementSelect: (elementId: string) => void;
  onElementUpdate: (elementId: string, updates: Partial<AnyPageElement>) => void;
  onElementDelete: (elementId: string) => void;
  onElementsReorder: (elements: AnyPageElement[]) => void;
  onAddElement: () => void;
}

export function PageBuilder({
  elements,
  selectedElementId,
  onElementSelect,
  onElementUpdate,
  onElementDelete,
  onElementsReorder,
  onAddElement
}: PageBuilderProps) {
  const handleDragEnd = useCallback((result: any) => {
    if (!result.destination) return;

    const items = Array.from(elements);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order property
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index
    }));

    onElementsReorder(updatedItems);
  }, [elements, onElementsReorder]);

  const renderElement = (element: AnyPageElement) => {
    const baseStyles = {
      textAlign: element.styles?.alignment || 'left',
      fontFamily: element.styles?.fontFamily,
      fontWeight: element.styles?.fontWeight,
      color: element.styles?.color,
      backgroundColor: element.styles?.backgroundColor,
      margin: element.styles?.margin,
      padding: element.styles?.padding,
      borderRadius: element.styles?.borderRadius,
    };

    switch (element.type) {
      case 'header':
        const HeaderTag = `h${element.content.level || 1}` as keyof JSX.IntrinsicElements;
        return (
          <HeaderTag 
            style={baseStyles}
            className={`fantasy-heading font-bold ${
              element.content.level === 1 ? 'text-4xl' :
              element.content.level === 2 ? 'text-3xl' :
              element.content.level === 3 ? 'text-2xl' :
              element.content.level === 4 ? 'text-xl' :
              element.content.level === 5 ? 'text-lg' : 'text-base'
            }`}
          >
            {element.content.text || 'Header Text'}
          </HeaderTag>
        );

      case 'text':
        return (
          <p style={baseStyles} className="text-muted-foreground">
            {element.content.text || 'Text content goes here...'}
          </p>
        );

      case 'image':
        return (
          <div style={baseStyles}>
            {element.content.src ? (
              <img
                src={element.content.src}
                alt={element.content.alt || ''}
                style={{
                  width: element.content.width || '100%',
                  height: element.content.height || 'auto'
                }}
                className="rounded-lg"
              />
            ) : (
              <div className="bg-muted rounded-lg h-48 flex items-center justify-center text-muted-foreground">
                No image selected
              </div>
            )}
            {element.content.caption && (
              <p className="text-sm text-muted-foreground text-center mt-2">
                {element.content.caption}
              </p>
            )}
          </div>
        );

      case 'button':
        return (
          <div style={baseStyles}>
            <Button
              variant={element.content.variant === 'primary' ? 'default' : element.content.variant || 'default'}
              size={element.content.size === 'md' ? 'default' : element.content.size || 'default'}
              className="inline-flex"
              onClick={(e) => e.preventDefault()}
            >
              {element.content.text || 'Button Text'}
            </Button>
          </div>
        );

      case 'divider':
        return (
          <hr 
            style={{
              ...baseStyles,
              borderStyle: element.content.style || 'solid',
              borderColor: element.content.color || 'var(--border)',
              borderWidth: element.content.thickness || '1px',
            }}
            className="my-4"
          />
        );

      case 'list':
        const ListTag = element.content.ordered ? 'ol' : 'ul';
        return (
          <ListTag style={baseStyles} className={element.content.ordered ? 'list-decimal' : 'list-disc'}>
            {(element.content.items || ['List item 1', 'List item 2']).map((item: string, index: number) => (
              <li key={index} className="ml-4">
                {item}
              </li>
            ))}
          </ListTag>
        );

      case 'columns':
        return (
          <div 
            className="grid gap-6" 
            style={{
              ...baseStyles,
              gridTemplateColumns: element.content.columns?.map((col: any) => col.width).join(' ') || 'repeat(2, 1fr)'
            }}>
            {(element.content.columns || []).map((column: any, index: number) => (
              <div key={column.id || index} className="space-y-4">
                {column.content?.map((nestedElement: AnyPageElement) => (
                  <div key={nestedElement.id}>
                    {renderElement(nestedElement)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div style={baseStyles} className="bg-muted p-4 rounded text-center text-muted-foreground">
            Unknown element type: {element.type}
          </div>
        );
    }
  };

  return (
    <div className="flex-1 bg-background page-builder-grid overflow-auto custom-scrollbar">
      <div className="min-h-full p-8">
        <div className="max-w-4xl mx-auto bg-card rounded-xl shadow-2xl min-h-[800px]">
          <div className="p-8 space-y-6">
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="page-elements">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                    {elements
                      .sort((a, b) => a.order - b.order)
                      .map((element, index) => (
                        <Draggable key={element.id} draggableId={element.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`relative group ${
                                selectedElementId === element.id
                                  ? 'ring-2 ring-primary ring-offset-2'
                                  : ''
                              } ${
                                snapshot.isDragging ? 'opacity-50' : ''
                              }`}
                            >
                              <Card 
                                className={`element-hover p-4 cursor-pointer transition-all duration-200 ${
                                  selectedElementId === element.id 
                                    ? 'border-primary bg-primary/5' 
                                    : 'border-border hover:border-primary/50'
                                }`}
                                onClick={() => onElementSelect(element.id)}
                                data-testid={`element-${element.id}`}
                              >
                                {/* Element Controls */}
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-1">
                                  <div
                                    {...provided.dragHandleProps}
                                    className="bg-muted hover:bg-muted/80 p-1 rounded cursor-grab active:cursor-grabbing"
                                    data-testid={`drag-handle-${element.id}`}
                                  >
                                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="bg-background hover:bg-muted h-8 w-8 p-0"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onElementSelect(element.id);
                                    }}
                                    data-testid={`edit-element-${element.id}`}
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="h-8 w-8 p-0"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onElementDelete(element.id);
                                    }}
                                    data-testid={`delete-element-${element.id}`}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>

                                {/* Element Type Badge */}
                                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Badge variant="secondary" className="text-xs">
                                    {element.type}
                                  </Badge>
                                </div>

                                {/* Element Content */}
                                <div className="mt-4">
                                  {renderElement(element)}
                                </div>
                              </Card>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>

            {/* Add Element Button */}
            <div className="flex justify-center py-8">
              <Button
                variant="outline"
                size="lg"
                onClick={onAddElement}
                className="border-dashed border-2 border-primary text-primary hover:bg-primary/10"
                data-testid="button-add-element"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Element
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface PageElement {
  id: string;
  type: 'header' | 'text' | 'image' | 'columns' | 'list' | 'divider' | 'button' | 'video';
  content: any;
  styles: {
    alignment?: 'left' | 'center' | 'right';
    fontSize?: string;
    fontWeight?: string;
    fontFamily?: string;
    color?: string;
    backgroundColor?: string;
    margin?: string;
    padding?: string;
    borderRadius?: string;
  };
  order: number;
}

export interface HeaderElement extends PageElement {
  type: 'header';
  content: {
    text: string;
    level: 1 | 2 | 3 | 4 | 5 | 6;
  };
}

export interface TextElement extends PageElement {
  type: 'text';
  content: {
    text: string;
    richText?: boolean;
  };
}

export interface ImageElement extends PageElement {
  type: 'image';
  content: {
    src: string;
    alt: string;
    caption?: string;
    width?: string;
    height?: string;
  };
}

export interface ColumnsElement extends PageElement {
  type: 'columns';
  content: {
    columns: Array<{
      id: string;
      content: PageElement[];
      width: string;
    }>;
  };
}

export interface ListElement extends PageElement {
  type: 'list';
  content: {
    items: string[];
    ordered: boolean;
  };
}

export interface DividerElement extends PageElement {
  type: 'divider';
  content: {
    style: 'solid' | 'dashed' | 'dotted';
    color?: string;
    thickness?: string;
  };
}

export interface ButtonElement extends PageElement {
  type: 'button';
  content: {
    text: string;
    href?: string;
    variant: 'primary' | 'secondary' | 'outline' | 'ghost';
    size: 'sm' | 'md' | 'lg';
  };
}

export interface VideoElement extends PageElement {
  type: 'video';
  content: {
    src: string;
    thumbnail?: string;
    autoplay?: boolean;
    controls?: boolean;
  };
}

export type AnyPageElement = 
  | HeaderElement 
  | TextElement 
  | ImageElement 
  | ColumnsElement 
  | ListElement 
  | DividerElement 
  | ButtonElement 
  | VideoElement;

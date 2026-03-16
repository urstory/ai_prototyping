declare module 'meet42-editor' {
  import React from 'react';

  export interface ToolbarButton {
    id: string;
    label: string;
    icon: string;
    onClick: (editor: any) => void;
  }

  export interface EditorConfig {
    placeholder?: string;
    content?: string;
    onUpdate?: (content: string) => void;
    imageUploadHandler?: (file: File) => Promise<string>;
    enableImageResize?: boolean;
    enableLinkPreview?: boolean;
    enableTable?: boolean;
    maxImageWidth?: number;
    maxImageHeight?: number;
    onFocus?: () => void;
    onBlur?: () => void;
    editable?: boolean;
    autofocus?: boolean;
  }

  export interface ToolbarConfig {
    showHeadingSelect?: boolean;
    showTextColor?: boolean;
    showHighlight?: boolean;
    showTextAlign?: boolean;
    showList?: boolean;
    showTable?: boolean;
    showImage?: boolean;
    showLink?: boolean;
    showCode?: boolean;
    showBlockquote?: boolean;
    customButtons?: ToolbarButton[];
  }

  export interface ColorPalette {
    textColors?: string[];
    highlightColors?: string[];
  }

  export interface EditorEvents {
    onCreate?: (editor: any) => void;
    onSelectionUpdate?: (editor: any) => void;
    onTransaction?: (editor: any) => void;
    onDestroy?: () => void;
  }

  export interface Meet42EditorProps {
    config?: EditorConfig;
    toolbar?: ToolbarConfig;
    colorPalette?: ColorPalette;
    events?: EditorEvents;
    className?: string;
    style?: React.CSSProperties;
    height?: number;
    width?: string | number;
  }

  export const Meet42Editor: React.FC<Meet42EditorProps>;
  export default Meet42Editor;
} 
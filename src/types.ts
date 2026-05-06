export type FileType =
  | 'folder'
  | 'ts'
  | 'tsx'
  | 'js'
  | 'jsx'
  | 'json'
  | 'css'
  | 'html'
  | 'md'
  | 'svg'
  | 'png'
  | 'jpg'
  | 'gif'
  | 'env'
  | 'gitignore'
  | 'lock'
  | 'yaml'
  | 'toml'
  | 'txt'
  | 'sh'
  | 'py'
  | 'rs'
  | 'go'
  | 'unknown';

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  children?: FileNode[];
  isOpen?: boolean;
  size?: string;
  modified?: string;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  nodeId: string | null;
}

export interface DragState {
  draggingId: string | null;
  overId: string | null;
}

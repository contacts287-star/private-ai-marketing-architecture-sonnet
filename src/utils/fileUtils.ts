import { FileNode, FileType } from '../types';

export function getFileType(name: string): FileType {
  if (name.startsWith('.env')) return 'env';
  if (name === '.gitignore') return 'gitignore';
  if (name.endsWith('-lock.json') || name.endsWith('.lock')) return 'lock';

  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  const map: Record<string, FileType> = {
    ts: 'ts',
    tsx: 'tsx',
    js: 'js',
    jsx: 'jsx',
    json: 'json',
    css: 'css',
    html: 'html',
    md: 'md',
    svg: 'svg',
    png: 'png',
    jpg: 'jpg',
    jpeg: 'jpg',
    gif: 'gif',
    yaml: 'yaml',
    yml: 'yaml',
    toml: 'toml',
    txt: 'txt',
    sh: 'sh',
    py: 'py',
    rs: 'rs',
    go: 'go',
  };
  return map[ext] ?? 'unknown';
}

export function findNodeById(nodes: FileNode[], id: string): FileNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function toggleNodeOpen(nodes: FileNode[], id: string): FileNode[] {
  return nodes.map((node) => {
    if (node.id === id) {
      return { ...node, isOpen: !node.isOpen };
    }
    if (node.children) {
      return { ...node, children: toggleNodeOpen(node.children, id) };
    }
    return node;
  });
}

export function deleteNodes(nodes: FileNode[], ids: Set<string>): FileNode[] {
  return nodes
    .filter((n) => !ids.has(n.id))
    .map((n) =>
      n.children ? { ...n, children: deleteNodes(n.children, ids) } : n
    );
}

export function renameNode(nodes: FileNode[], id: string, newName: string): FileNode[] {
  return nodes.map((node) => {
    if (node.id === id) {
      const type = node.type === 'folder' ? 'folder' : getFileType(newName);
      return { ...node, name: newName, type };
    }
    if (node.children) {
      return { ...node, children: renameNode(node.children, id, newName) };
    }
    return node;
  });
}

export function addNode(
  nodes: FileNode[],
  parentId: string,
  newNode: FileNode
): FileNode[] {
  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        isOpen: true,
        children: [...(node.children ?? []), newNode],
      };
    }
    if (node.children) {
      return { ...node, children: addNode(node.children, parentId, newNode) };
    }
    return node;
  });
}

export function flattenTree(nodes: FileNode[], depth = 0): Array<{ node: FileNode; depth: number }> {
  const result: Array<{ node: FileNode; depth: number }> = [];
  for (const node of nodes) {
    result.push({ node, depth });
    if (node.type === 'folder' && node.isOpen && node.children) {
      result.push(...flattenTree(node.children, depth + 1));
    }
  }
  return result;
}

export function getAllDescendantIds(node: FileNode): string[] {
  if (!node.children) return [];
  const ids: string[] = [];
  for (const child of node.children) {
    ids.push(child.id);
    ids.push(...getAllDescendantIds(child));
  }
  return ids;
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

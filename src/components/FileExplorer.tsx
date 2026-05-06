import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ContextMenuState, FileNode } from '../types';
import { initialFileTree } from '../data/fileTree';
import {
  addNode,
  deleteNodes,
  findNodeById,
  flattenTree,
  generateId,
  renameNode,
  toggleNodeOpen,
} from '../utils/fileUtils';
import { Toolbar } from './Toolbar';
import { TreeNode } from './TreeNode';
import { ContextMenu } from './ContextMenu';
import { StatusBar } from './StatusBar';

function collapseAll(nodes: FileNode[]): FileNode[] {
  return nodes.map((n) => ({
    ...n,
    isOpen: false,
    children: n.children ? collapseAll(n.children) : undefined,
  }));
}

function countItems(nodes: FileNode[]): { files: number; folders: number } {
  let files = 0;
  let folders = 0;
  for (const n of nodes) {
    if (n.type === 'folder') {
      folders++;
      if (n.children) {
        const sub = countItems(n.children);
        files += sub.files;
        folders += sub.folders;
      }
    } else {
      files++;
    }
  }
  return { files, folders };
}

function searchTree(nodes: FileNode[], query: string): FileNode[] {
  const q = query.toLowerCase();
  return nodes.flatMap((n) => {
    if (n.type === 'folder') {
      const matchedChildren = searchTree(n.children ?? [], q);
      if (matchedChildren.length > 0 || n.name.toLowerCase().includes(q)) {
        return [{ ...n, isOpen: true, children: matchedChildren.length ? matchedChildren : n.children }];
      }
      return [];
    } else {
      return n.name.toLowerCase().includes(q) ? [n] : [];
    }
  });
}

const COPY_KEY = 'vscode_copied_nodes';

export const FileExplorer: React.FC = () => {
  const [tree, setTree] = useState<FileNode[]>(initialFileTree);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [lastSelected, setLastSelected] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false, x: 0, y: 0, nodeId: null,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const explorerRef = useRef<HTMLDivElement>(null);
  const [newNodeParentId, setNewNodeParentId] = useState<string | null>(null);
  const [newNodeType, setNewNodeType] = useState<'file' | 'folder'>('file');
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const displayTree = useMemo(() => {
    if (!searchQuery.trim()) return tree;
    return searchTree(tree, searchQuery.trim());
  }, [tree, searchQuery]);

  const flatItems = useMemo(() => flattenTree(displayTree), [displayTree]);

  const { files: totalFiles, folders: totalFolders } = useMemo(() => countItems(tree), [tree]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement;
      const isInput = active?.tagName === 'INPUT';
      if (isInput) return;

      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        setSelected(new Set(flatItems.map((i) => i.node.id)));
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selected.size > 0) handleDelete();
      }
      if (e.key === 'F2' && selected.size === 1) {
        const [id] = [...selected];
        setRenamingId(id);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        if (selected.size > 0) handleCopy();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, flatItems]);

  const handleSelect = useCallback((id: string, e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey) {
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
      setLastSelected(id);
    } else if (e.shiftKey && lastSelected) {
      const ids = flatItems.map((i) => i.node.id);
      const fromIdx = ids.indexOf(lastSelected);
      const toIdx = ids.indexOf(id);
      const [start, end] = fromIdx < toIdx ? [fromIdx, toIdx] : [toIdx, fromIdx];
      setSelected(new Set(ids.slice(start, end + 1)));
    } else {
      setSelected(new Set([id]));
      setLastSelected(id);
    }
  }, [flatItems, lastSelected]);

  const handleToggle = useCallback((id: string) => {
    setTree((prev) => toggleNodeOpen(prev, id));
  }, []);

  const handleContextMenu = useCallback((id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (!selected.has(id)) {
      setSelected(new Set([id]));
      setLastSelected(id);
    }
    setContextMenu({ visible: true, x: e.clientX, y: e.clientY, nodeId: id });
  }, [selected]);

  const closeContextMenu = useCallback(() => {
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleRenameConfirm = useCallback((id: string, name: string) => {
    setTree((prev) => renameNode(prev, id, name));
    setRenamingId(null);
    showToast(`Renamed to "${name}"`);
  }, [showToast]);

  const handleDelete = useCallback(() => {
    if (selected.size === 0) return;
    const count = selected.size;
    setTree((prev) => deleteNodes(prev, selected));
    setSelected(new Set());
    setLastSelected(null);
    showToast(`Deleted ${count} item${count > 1 ? 's' : ''}`);
  }, [selected, showToast]);

  const handleCopy = useCallback(() => {
    const names = flatItems
      .filter((i) => selected.has(i.node.id))
      .map((i) => i.node.name)
      .join(', ');
    sessionStorage.setItem(COPY_KEY, JSON.stringify([...selected]));
    showToast(`Copied: ${names}`);
  }, [flatItems, selected, showToast]);

  const handleCollapseAll = useCallback(() => {
    setTree((prev) => collapseAll(prev));
  }, []);

  const handleRefresh = useCallback(() => {
    setTree(initialFileTree);
    setSelected(new Set());
    setLastSelected(null);
    setSearchQuery('');
    showToast('Explorer refreshed');
  }, [showToast]);

  const handleNewFile = useCallback(() => {
    const targetId = contextMenu.nodeId ?? (lastSelected ?? tree[0]?.id ?? null);
    if (!targetId) return;
    const node = findNodeById(tree, targetId);
    const parentId = node?.type === 'folder' ? targetId : (getParentId(tree, targetId) ?? tree[0]?.id);
    if (!parentId) return;
    setNewNodeParentId(parentId);
    setNewNodeType('file');
    setIsCreatingNew(true);
    setTree((prev) => toggleNodeOpenIfFolder(prev, parentId));
  }, [contextMenu.nodeId, lastSelected, tree]);

  const handleNewFolder = useCallback(() => {
    const targetId = contextMenu.nodeId ?? (lastSelected ?? tree[0]?.id ?? null);
    if (!targetId) return;
    const node = findNodeById(tree, targetId);
    const parentId = node?.type === 'folder' ? targetId : (getParentId(tree, targetId) ?? tree[0]?.id);
    if (!parentId) return;
    setNewNodeParentId(parentId);
    setNewNodeType('folder');
    setIsCreatingNew(true);
    setTree((prev) => toggleNodeOpenIfFolder(prev, parentId));
  }, [contextMenu.nodeId, lastSelected, tree]);

  const handleNewNodeConfirm = useCallback((name: string) => {
    if (!newNodeParentId || !name.trim()) {
      setIsCreatingNew(false);
      return;
    }
    const id = generateId();
    const newNode: FileNode = {
      id,
      name: name.trim(),
      type: newNodeType === 'folder' ? 'folder' : 'unknown',
      children: newNodeType === 'folder' ? [] : undefined,
      modified: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setTree((prev) => addNode(prev, newNodeParentId, newNode));
    setIsCreatingNew(false);
    setNewNodeParentId(null);
    setSelected(new Set([id]));
    showToast(`Created "${name.trim()}"`);
  }, [newNodeParentId, newNodeType, showToast]);

  const handleOpenInEditor = useCallback((nodeId: string) => {
    const node = findNodeById(tree, nodeId);
    if (node && node.type !== 'folder') {
      window.dispatchEvent(new CustomEvent('open-file', { detail: { node } }));
      showToast(`Opened "${node.name}"`);
    }
  }, [tree, showToast]);

  const handleOpenNode = useCallback((node: FileNode) => {
    if (node.type !== 'folder') {
      window.dispatchEvent(new CustomEvent('open-file', { detail: { node } }));
    }
  }, []);

  const handleRevealInFinder = useCallback((nodeId: string) => {
    const node = findNodeById(tree, nodeId);
    if (node) showToast(`Revealing "${node.name}" in Finder…`);
  }, [tree, showToast]);

  const handleCopyPath = useCallback((nodeId: string) => {
    const node = findNodeById(tree, nodeId);
    if (node) {
      showToast(`Copied path: /workspace/${node.name}`);
    }
  }, [tree, showToast]);

  // Click on empty area deselects
  const handleExplorerClick = useCallback((e: React.MouseEvent) => {
    if (e.target === explorerRef.current) {
      setSelected(new Set());
    }
  }, []);

  const contextNode = contextMenu.nodeId ? findNodeById(tree, contextMenu.nodeId) : null;
  const contextIsFolder = contextNode?.type === 'folder';

  const contextMenuItems = useMemo(() => {
    const nodeId = contextMenu.nodeId;
    if (!nodeId) return [];

    return [
      {
        label: 'New File',
        icon: <NewFileIcon />,
        action: handleNewFile,
      },
      {
        label: 'New Folder',
        icon: <NewFolderIcon />,
        action: handleNewFolder,
        divider: false,
      },
      {
        label: 'Open in Editor',
        icon: <OpenIcon />,
        action: () => handleOpenInEditor(nodeId),
        divider: true,
        disabled: contextIsFolder,
      },
      {
        label: 'Rename',
        icon: <RenameIcon />,
        action: () => { setRenamingId(nodeId); },
        shortcut: 'F2',
        disabled: selected.size > 1,
      },
      {
        label: `Delete${selected.size > 1 ? ` (${selected.size} items)` : ''}`,
        icon: <TrashIcon />,
        action: handleDelete,
        danger: true,
        shortcut: 'Del',
        divider: true,
      },
      {
        label: 'Copy',
        icon: <CopyIcon />,
        action: handleCopy,
        shortcut: '⌘C',
        divider: true,
      },
      {
        label: 'Copy Path',
        icon: <CopyPathIcon />,
        action: () => handleCopyPath(nodeId),
        shortcut: '⌘⇧C',
      },
      {
        label: 'Reveal in Finder',
        icon: <FinderIcon />,
        action: () => handleRevealInFinder(nodeId),
        divider: true,
      },
    ];
  }, [
    contextMenu.nodeId, contextIsFolder, selected.size,
    handleNewFile, handleNewFolder, handleDelete, handleCopy,
    handleCopyPath, handleRevealInFinder, handleOpenInEditor,
  ]);

  const selectedNodeObj = lastSelected ? findNodeById(tree, lastSelected) : null;

  // Compute depth for new node insertion display
  const newNodeDepth = useMemo(() => {
    if (!newNodeParentId) return 1;
    const flat = flattenTree(displayTree);
    const item = flat.find((i) => i.node.id === newNodeParentId);
    return item ? item.depth + 1 : 1;
  }, [newNodeParentId, displayTree]);

  return (
    <div className="flex flex-col h-full bg-[#252526] text-[#CCCCCC] overflow-hidden relative select-none">
      <Toolbar
        onNewFile={handleNewFile}
        onNewFolder={handleNewFolder}
        onCollapseAll={handleCollapseAll}
        onRefresh={handleRefresh}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Tree area */}
      <div
        ref={explorerRef}
        className="flex-1 overflow-y-auto py-1 cursor-default"
        onClick={handleExplorerClick}
        onContextMenu={(e) => {
          e.preventDefault();
          setContextMenu({ visible: true, x: e.clientX, y: e.clientY, nodeId: tree[0]?.id ?? null });
        }}
      >
        {flatItems.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 gap-2 text-[#858585] text-[12px]">
            <svg className="w-8 h-8 opacity-30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <span>No files match "{searchQuery}"</span>
          </div>
        )}

        {flatItems.map(({ node, depth }) => (
          <TreeNode
            key={node.id}
            node={node}
            depth={depth}
            isSelected={selected.size === 1 && selected.has(node.id)}
            isMultiSelected={selected.size > 1 && selected.has(node.id)}
            isRenaming={renamingId === node.id}
            onToggle={handleToggle}
            onSelect={handleSelect}
            onContextMenu={handleContextMenu}
            onRenameConfirm={handleRenameConfirm}
            onRenameCancel={() => setRenamingId(null)}
            onOpen={handleOpenNode}
          />
        ))}

        {/* Inline new node input */}
        {isCreatingNew && newNodeParentId && (
          <NewNodeInput
            depth={newNodeDepth}
            type={newNodeType}
            onConfirm={handleNewNodeConfirm}
            onCancel={() => setIsCreatingNew(false)}
          />
        )}
      </div>

      <StatusBar
        selectedNode={selectedNodeObj}
        selectionCount={selected.size}
        totalFiles={totalFiles}
        totalFolders={totalFolders}
      />

      {contextMenu.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={contextMenuItems}
          onClose={closeContextMenu}
        />
      )}

      {/* Toast notification */}
      {toast && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#3C3C3C] border border-[#555] text-[#CCCCCC] text-[12px] px-4 py-2 rounded shadow-xl whitespace-nowrap z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
};

// ─── Inline New Node Input ──────────────────────────────────────────────────

interface NewNodeInputProps {
  depth: number;
  type: 'file' | 'folder';
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

const NewNodeInput: React.FC<NewNodeInputProps> = ({ depth, type, onConfirm, onCancel }) => {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const paddingLeft = depth * 12 + 8;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); if (value.trim()) onConfirm(value.trim()); else onCancel(); }
    if (e.key === 'Escape') { e.preventDefault(); onCancel(); }
  };

  return (
    <div className="flex items-center gap-1 h-[22px] mx-1 rounded-sm bg-[#1A3A56]" style={{ paddingLeft }}>
      <span className="w-4 h-4 shrink-0" />
      <span className="shrink-0">
        {type === 'folder' ? (
          <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
          </svg>
        ) : (
          <svg className="w-4 h-4 text-[#C5C5C5]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
          </svg>
        )}
      </span>
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => { if (value.trim()) onConfirm(value.trim()); else onCancel(); }}
        placeholder={type === 'folder' ? 'folder name' : 'file name'}
        className="flex-1 min-w-0 bg-[#3C3C3C] text-[#CCCCCC] text-[13px] px-1 py-0 border border-[#007ACC] outline-none rounded-sm placeholder-[#858585]"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

// ─── Helper functions ──────────────────────────────────────────────────────

function getParentId(nodes: FileNode[], childId: string): string | null {
  for (const node of nodes) {
    if (node.children) {
      if (node.children.some((c) => c.id === childId)) return node.id;
      const found = getParentId(node.children, childId);
      if (found) return found;
    }
  }
  return null;
}

function toggleNodeOpenIfFolder(nodes: FileNode[], id: string): FileNode[] {
  return nodes.map((node) => {
    if (node.id === id && node.type === 'folder') return { ...node, isOpen: true };
    if (node.children) return { ...node, children: toggleNodeOpenIfFolder(node.children, id) };
    return node;
  });
}

// ─── Context Menu Icons ────────────────────────────────────────────────────

const NewFileIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm0 2l4 4h-4V4zM11 17v-3H8v-2h3v-3h2v3h3v2h-3v3h-2z" />
  </svg>
);
const NewFolderIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z" />
  </svg>
);
const OpenIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
  </svg>
);
const RenameIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
  </svg>
);
const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
  </svg>
);
const CopyPathIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.12 15.88 0 13.3 0c-1.3 0-2.48.52-3.34 1.36L8 3.36l-1.96-2C5.17.52 3.98 0 2.7 0 1.12 0 0 1.12 0 2.7c0 .44.11.86.18 1.3H0v18h20V6zm-9-3.64A1.97 1.97 0 0 1 12.3 2c.95 0 1.7.74 1.7 1.7 0 .3-.07.6-.2.87L12 7.36l-1.8-2.79A1.75 1.75 0 0 1 10 4v-.64zM2 20V8h7.78l2.22 3.44L14.22 8H20v12H2z" />
  </svg>
);
const FinderIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
  </svg>
);

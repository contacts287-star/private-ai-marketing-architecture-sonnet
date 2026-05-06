import React from 'react';
import { FileNode } from '../types';
import { FileIcon } from './FileIcon';
import { RenameInput } from './RenameInput';

interface Props {
  node: FileNode;
  depth: number;
  isSelected: boolean;
  isMultiSelected: boolean;
  isRenaming: boolean;
  onToggle: (id: string) => void;
  onSelect: (id: string, e: React.MouseEvent) => void;
  onContextMenu: (id: string, e: React.MouseEvent) => void;
  onRenameConfirm: (id: string, name: string) => void;
  onRenameCancel: () => void;
  onOpen?: (node: FileNode) => void;
}

const ChevronRight = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 17l5-5-5-5v10z" />
  </svg>
);

const ChevronDown = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 10l5 5 5-5H7z" />
  </svg>
);

export const TreeNode: React.FC<Props> = ({
  node,
  depth,
  isSelected,
  isMultiSelected,
  isRenaming,
  onToggle,
  onSelect,
  onContextMenu,
  onRenameConfirm,
  onRenameCancel,
  onOpen,
}) => {
  const isFolder = node.type === 'folder';
  const paddingLeft = depth * 12 + 8;

  const bg = isSelected
    ? 'bg-[#094771]'
    : isMultiSelected
    ? 'bg-[#1A3A56]'
    : 'hover:bg-[#2A2D2E]';

  const textColor = isSelected ? 'text-white' : 'text-[#CCCCCC]';

  return (
    <div
      className={`group flex items-center gap-1 h-[22px] cursor-pointer select-none rounded-sm mx-1 ${bg} ${textColor} transition-colors duration-75`}
      style={{ paddingLeft }}
      onClick={(e) => {
        if (!isRenaming) {
          onSelect(node.id, e);
          if (isFolder) onToggle(node.id);
        }
      }}
      onDoubleClick={() => {
        if (!isFolder && onOpen) onOpen(node);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onContextMenu(node.id, e);
      }}
    >
      {/* Chevron for folders */}
      <span className="w-4 h-4 flex items-center justify-center shrink-0 text-[#858585]">
        {isFolder ? (
          node.isOpen ? <ChevronDown /> : <ChevronRight />
        ) : null}
      </span>

      {/* File Icon */}
      <span className="shrink-0">
        <FileIcon type={node.type} isOpen={node.isOpen} />
      </span>

      {/* Name / Rename Input */}
      {isRenaming ? (
        <RenameInput
          initialName={node.name}
          onConfirm={(name) => onRenameConfirm(node.id, name)}
          onCancel={onRenameCancel}
        />
      ) : (
        <span className="truncate text-[13px] leading-none ml-1 flex-1 min-w-0">
          {node.name}
        </span>
      )}

      {/* File size badge (shown on hover for non-folders) */}
      {!isFolder && !isRenaming && node.size && (
        <span className="hidden group-hover:block text-[11px] text-[#858585] pr-2 shrink-0">
          {node.size}
        </span>
      )}
    </div>
  );
};

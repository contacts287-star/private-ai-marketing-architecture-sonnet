import React from 'react';
import { FileNode } from '../types';

interface Props {
  selectedNode: FileNode | null;
  selectionCount: number;
  totalFiles: number;
  totalFolders: number;
}

export const StatusBar: React.FC<Props> = ({
  selectedNode,
  selectionCount,
  totalFiles,
  totalFolders,
}) => {
  return (
    <div className="flex items-center justify-between px-3 py-1 bg-[#007ACC] text-white text-[11px] shrink-0 gap-4">
      <div className="flex items-center gap-3 truncate">
        {selectedNode ? (
          <span className="truncate">
            {selectionCount > 1
              ? `${selectionCount} items selected`
              : selectedNode.name}
          </span>
        ) : (
          <span className="opacity-70">No selection</span>
        )}
        {selectedNode?.modified && selectionCount === 1 && (
          <span className="opacity-70 shrink-0">Modified: {selectedNode.modified}</span>
        )}
        {selectedNode?.size && selectionCount === 1 && (
          <span className="opacity-70 shrink-0">{selectedNode.size}</span>
        )}
      </div>
      <div className="flex items-center gap-3 shrink-0 opacity-80">
        <span>{totalFolders} folders</span>
        <span>{totalFiles} files</span>
      </div>
    </div>
  );
};

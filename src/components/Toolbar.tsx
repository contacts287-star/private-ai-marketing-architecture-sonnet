import React from 'react';

interface Props {
  onNewFile: () => void;
  onNewFolder: () => void;
  onCollapseAll: () => void;
  onRefresh: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const IconBtn: React.FC<{
  onClick: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ onClick, title, children }) => (
  <button
    title={title}
    onClick={onClick}
    className="p-1 rounded text-[#BBBBBB] hover:text-white hover:bg-[#3C3C3C] transition-colors"
  >
    {children}
  </button>
);

export const Toolbar: React.FC<Props> = ({
  onNewFile,
  onNewFolder,
  onCollapseAll,
  onRefresh,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="flex flex-col shrink-0">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#252526] border-b border-[#1E1E1E]">
        <span className="text-[11px] font-semibold tracking-widest text-[#BBBBBB] uppercase">
          Explorer
        </span>
        <div className="flex items-center gap-0.5">
          {/* New File */}
          <IconBtn title="New File" onClick={onNewFile}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm0 2l4 4h-4V4zM11 17v-3H8v-2h3v-3h2v3h3v2h-3v3h-2z" />
            </svg>
          </IconBtn>
          {/* New Folder */}
          <IconBtn title="New Folder" onClick={onNewFolder}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z" />
            </svg>
          </IconBtn>
          {/* Collapse All */}
          <IconBtn title="Collapse All" onClick={onCollapseAll}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 15h16v-2H4v2zm0 4h16v-2H4v2zm0-8h16V9H4v2zm0-6v2h16V5H4z" />
            </svg>
          </IconBtn>
          {/* Refresh */}
          <IconBtn title="Refresh Explorer" onClick={onRefresh}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
            </svg>
          </IconBtn>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-3 py-1.5 bg-[#252526] border-b border-[#1E1E1E]">
        <div className="relative">
          <svg
            className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#858585]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#3C3C3C] text-[#CCCCCC] text-[12px] pl-7 pr-3 py-1 rounded-sm border border-transparent focus:border-[#007ACC] outline-none placeholder-[#858585]"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#858585] hover:text-white"
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

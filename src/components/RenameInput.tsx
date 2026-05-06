import React, { useEffect, useRef, useState } from 'react';

interface Props {
  initialName: string;
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

export const RenameInput: React.FC<Props> = ({ initialName, onConfirm, onCancel }) => {
  const [value, setValue] = useState(initialName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    // Select without extension for files
    const dotIdx = initialName.lastIndexOf('.');
    if (dotIdx > 0) {
      inputRef.current?.setSelectionRange(0, dotIdx);
    } else {
      inputRef.current?.select();
    }
  }, [initialName]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (value.trim()) onConfirm(value.trim());
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      onCancel();
    }
  };

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={() => {
        if (value.trim()) onConfirm(value.trim());
        else onCancel();
      }}
      className="flex-1 min-w-0 bg-[#3C3C3C] text-[#CCCCCC] text-[13px] px-1 py-0.5 border border-[#007ACC] outline-none rounded-sm"
      onClick={(e) => e.stopPropagation()}
    />
  );
};

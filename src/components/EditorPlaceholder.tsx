import React from 'react';
import { FileNode } from '../types';
import { FileIcon } from './FileIcon';

interface Props {
  openFiles: FileNode[];
  activeFileId: string | null;
  onTabClick: (id: string) => void;
  onTabClose: (id: string) => void;
}

const WELCOME_CODE = `// Welcome to VS Code File Explorer
// 
// ✨ Features:
//   • Tree view with folder expand/collapse
//   • File icons by type (TS, TSX, JS, JSON, CSS, ...)
//   • Multi-select (Ctrl+Click, Shift+Click, Ctrl+A)
//   • Right-click context menu
//   • Rename (F2), Delete (Del), New File/Folder
//   • Search/filter files in real time
//   • Inline file creation
//
// Try right-clicking on any file or folder!`;

function getLanguageColor(type: string): string {
  const map: Record<string, string> = {
    tsx: '#149ECA', jsx: '#149ECA',
    ts: '#3178C6',
    js: '#F7DF1E',
    json: '#CBCB41',
    css: '#264DE4',
    html: '#E34C26',
    md: '#519ABA',
    py: '#3572A5',
    rs: '#DEA584',
    go: '#00ACD7',
    sh: '#4EAA25',
    yaml: '#CC3E44',
  };
  return map[type] ?? '#858585';
}

function getLanguageName(type: string): string {
  const map: Record<string, string> = {
    tsx: 'TypeScript React',
    jsx: 'JavaScript React',
    ts: 'TypeScript',
    js: 'JavaScript',
    json: 'JSON',
    css: 'CSS',
    html: 'HTML',
    md: 'Markdown',
    py: 'Python',
    rs: 'Rust',
    go: 'Go',
    sh: 'Shell Script',
    yaml: 'YAML',
    env: 'Environment',
    gitignore: 'Git Ignore',
    lock: 'Lock File',
    svg: 'SVG',
    png: 'PNG Image',
    jpg: 'JPEG Image',
    gif: 'GIF Image',
  };
  return map[type] ?? 'Plain Text';
}

function generateFakeCode(node: FileNode): string {
  switch (node.type) {
    case 'tsx':
    case 'jsx':
      return `import React from 'react';\n\ninterface ${node.name.replace(/\.\w+$/, '')}Props {\n  className?: string;\n}\n\nexport const ${node.name.replace(/\.\w+$/, '')}: React.FC<${node.name.replace(/\.\w+$/, '')}Props> = ({ className }) => {\n  return (\n    <div className={className}>\n      <h1>Hello from ${node.name.replace(/\.\w+$/, '')}</h1>\n    </div>\n  );\n};\n\nexport default ${node.name.replace(/\.\w+$/, '')};`;
    case 'ts':
      return `export interface Config {\n  name: string;\n  version: string;\n  debug: boolean;\n}\n\nexport function greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\nexport const DEFAULT_CONFIG: Config = {\n  name: '${node.name.replace(/\.\w+$/, '')}',\n  version: '1.0.0',\n  debug: false,\n};`;
    case 'json':
      return `{\n  "name": "${node.name.replace(/\.\w+$/, '')}",\n  "version": "1.0.0",\n  "description": "Generated configuration",\n  "scripts": {\n    "dev": "vite",\n    "build": "tsc && vite build",\n    "preview": "vite preview"\n  },\n  "dependencies": {\n    "react": "^18.2.0",\n    "react-dom": "^18.2.0"\n  }\n}`;
    case 'css':
      return `/* ${node.name} */\n\n:root {\n  --primary: #007ACC;\n  --background: #1E1E1E;\n  --foreground: #CCCCCC;\n  --border: #3C3C3C;\n}\n\n.container {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  background: var(--background);\n  color: var(--foreground);\n}\n\n.button {\n  padding: 8px 16px;\n  border-radius: 4px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  cursor: pointer;\n}`;
    case 'md':
      return `# ${node.name.replace(/\.\w+$/, '')}\n\n## Overview\n\nThis is the documentation for the project.\n\n## Installation\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n## Usage\n\nDescribe how to use this project here.\n\n## Contributing\n\nPull requests are welcome. Please open an issue first.`;
    case 'yaml':
      return `name: ${node.name.replace(/\.\w+$/, '')}\n\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Setup Node.js\n        uses: actions/setup-node@v3\n        with:\n          node-version: '18'\n      - run: npm ci\n      - run: npm run build`;
    case 'env':
      return `# Environment Variables\n# Do not commit this file to version control\n\nNODE_ENV=development\nPORT=3000\n\n# API Configuration\nAPI_BASE_URL=https://api.example.com\nAPI_KEY=your_api_key_here\n\n# Database\nDB_HOST=localhost\nDB_PORT=5432\nDB_NAME=mydb\nDB_USER=admin\nDB_PASSWORD=secret`;
    default:
      return `# ${node.name}\n\nFile content would appear here.\nType: ${node.type}\nSize: ${node.size ?? 'Unknown'}\nModified: ${node.modified ?? 'Unknown'}`;
  }
}

export const EditorPlaceholder: React.FC<Props> = ({
  openFiles,
  activeFileId,
  onTabClick,
  onTabClose,
}) => {
  const activeFile = openFiles.find((f) => f.id === activeFileId) ?? null;
  const code = activeFile ? generateFakeCode(activeFile) : WELCOME_CODE;
  const lines = code.split('\n');

  return (
    <div className="flex flex-col h-full bg-[#1E1E1E] overflow-hidden">
      {/* Tab bar */}
      <div className="flex items-end bg-[#252526] border-b border-[#1E1E1E] overflow-x-auto shrink-0">
        {openFiles.length === 0 ? (
          <div className="px-4 py-2 text-[12px] text-[#858585]">No open editors</div>
        ) : (
          openFiles.map((file) => {
            const isActive = file.id === activeFileId;
            return (
              <div
                key={file.id}
                onClick={() => onTabClick(file.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-[13px] cursor-pointer shrink-0 border-t-2 transition-colors group
                  ${isActive
                    ? 'bg-[#1E1E1E] text-[#CCCCCC] border-[#007ACC]'
                    : 'bg-[#2D2D2D] text-[#969696] border-transparent hover:bg-[#1E1E1E] hover:text-[#CCCCCC]'
                  }`}
              >
                <FileIcon type={file.type} className="w-3.5 h-3.5" />
                <span>{file.name}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); onTabClose(file.id); }}
                  className={`w-4 h-4 rounded-sm flex items-center justify-center transition-colors ml-0.5
                    ${isActive ? 'text-[#CCCCCC] hover:bg-[#3C3C3C]' : 'text-transparent group-hover:text-[#969696] hover:bg-[#3C3C3C]'}`}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                  </svg>
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Code area */}
      {activeFile ? (
        <div className="flex-1 overflow-auto font-mono text-[13px] leading-[20px]">
          <div className="flex min-h-full">
            {/* Line numbers */}
            <div className="text-right pr-4 pl-3 text-[#858585] bg-[#1E1E1E] shrink-0 select-none pt-3"
              style={{ minWidth: '3rem' }}
            >
              {lines.map((_, i) => (
                <div key={i} className="leading-[20px]">{i + 1}</div>
              ))}
            </div>
            {/* Code */}
            <div className="flex-1 pl-4 pr-8 pt-3 pb-8 overflow-x-auto">
              <pre className="text-[#D4D4D4] whitespace-pre">{code}</pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 bg-[#1E1E1E] text-center px-8">
          <div className="flex flex-col items-center gap-3">
            <svg className="w-16 h-16 opacity-10 text-[#CCCCCC]" viewBox="0 0 100 100" fill="currentColor">
              <path d="M73.5 8.3L8.3 51.9l65.2 43.6V8.3zm-8.3 63.1L22.7 51.9l42.5-28.5v39z" />
              <path d="M91.7 8.3v83.4l-18.2-12.2V20.5z" />
            </svg>
            <p className="text-[#858585] text-[13px]">Click a file to open it in the editor</p>
          </div>
          <div className="bg-[#252526] border border-[#3C3C3C] rounded-lg p-5 text-left max-w-sm w-full">
            <pre className="text-[12px] text-[#6A9955] leading-[18px] font-mono">{WELCOME_CODE}</pre>
          </div>
        </div>
      )}

      {/* Bottom bar for active file */}
      {activeFile && (
        <div className="flex items-center justify-between px-4 py-1 bg-[#007ACC] text-white text-[11px] shrink-0">
          <div className="flex items-center gap-4">
            <span>
              <svg className="inline w-3 h-3 mr-1 -mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
              </svg>
              {activeFile.modified}
            </span>
            <span>{activeFile.size}</span>
          </div>
          <div className="flex items-center gap-4">
            <span
              className="flex items-center gap-1"
            >
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ background: getLanguageColor(activeFile.type) }}
              />
              {getLanguageName(activeFile.type)}
            </span>
            <span>UTF-8</span>
            <span>LF</span>
            <span>Spaces: 2</span>
          </div>
        </div>
      )}
    </div>
  );
};

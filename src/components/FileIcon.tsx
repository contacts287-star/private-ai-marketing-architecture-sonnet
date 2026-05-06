import React from 'react';
import { FileType } from '../types';

interface Props {
  type: FileType;
  isOpen?: boolean;
  className?: string;
}

export const FileIcon: React.FC<Props> = ({ type, isOpen, className = 'w-4 h-4' }) => {
  switch (type) {
    case 'folder':
      return isOpen ? (
        <svg className={`${className} text-yellow-400`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 6h-8l-2-2H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z" />
        </svg>
      ) : (
        <svg className={`${className} text-yellow-400`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
        </svg>
      );

    case 'tsx':
    case 'jsx':
      return (
        <svg className={`${className}`} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#149ECA" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">
            {type.toUpperCase()}
          </text>
        </svg>
      );

    case 'ts':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">
            TS
          </text>
        </svg>
      );

    case 'js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <text x="12" y="16" textAnchor="middle" fill="#333" fontSize="8" fontWeight="bold" fontFamily="monospace">
            JS
          </text>
        </svg>
      );

    case 'json':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#CBCB41" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="monospace">
            JSON
          </text>
        </svg>
      );

    case 'css':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#264DE4" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            CSS
          </text>
        </svg>
      );

    case 'html':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#E34C26" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="bold" fontFamily="monospace">
            HTML
          </text>
        </svg>
      );

    case 'md':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#519ABA" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            MD
          </text>
        </svg>
      );

    case 'svg':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#FFB13B" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="monospace">
            SVG
          </text>
        </svg>
      );

    case 'png':
    case 'jpg':
    case 'gif':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#A074C4" />
          <circle cx="8" cy="8" r="2" fill="white" opacity="0.8" />
          <path d="M3 16l5-6 4 5 3-3 6 7H3z" fill="white" opacity="0.8" />
        </svg>
      );

    case 'env':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#ECD53F" />
          <text x="12" y="16" textAnchor="middle" fill="#333" fontSize="5.5" fontWeight="bold" fontFamily="monospace">
            ENV
          </text>
        </svg>
      );

    case 'gitignore':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#F54D27" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="5" fontWeight="bold" fontFamily="monospace">
            GIT
          </text>
        </svg>
      );

    case 'lock':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#6B8E6B" />
          <path
            d="M12 8a2 2 0 0 0-2 2v1H9a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-1v-1a2 2 0 0 0-2-2zm0 1.5a.5.5 0 0 1 .5.5v1h-1v-1a.5.5 0 0 1 .5-.5z"
            fill="white"
          />
        </svg>
      );

    case 'yaml':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#CC3E44" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="bold" fontFamily="monospace">
            YAML
          </text>
        </svg>
      );

    case 'py':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#3572A5" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            PY
          </text>
        </svg>
      );

    case 'rs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#DEA584" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            RS
          </text>
        </svg>
      );

    case 'go':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#00ACD7" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            GO
          </text>
        </svg>
      );

    case 'sh':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#4EAA25" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">
            SH
          </text>
        </svg>
      );

    default:
      return (
        <svg className={`${className} text-[#C5C5C5]`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
        </svg>
      );
  }
};

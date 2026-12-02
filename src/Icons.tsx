import React from 'react';

export interface IconProps {
  size?: number;
  className?: string;
}

const SvgBase: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 18,
  className = '',
  children,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconPlus: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M12 5v14M5 12h14" />
  </SvgBase>
);

export const IconType: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </SvgBase>
);

export const IconShapes: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <circle cx="17.5" cy="17.5" r="3.5" />
  </SvgBase>
);

export const IconImage: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </SvgBase>
);

export const IconDownload: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </SvgBase>
);

export const IconQuote: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </SvgBase>
);

export const IconRefreshCw: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </SvgBase>
);

export const IconSun: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 5.66 1.41-1.41m11.32-11.32 1.41-1.41" />
  </SvgBase>
);

export const IconMoon: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </SvgBase>
);

export const IconTrash: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </SvgBase>
);

export const IconCopy: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </SvgBase>
);

export const IconUndo: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </SvgBase>
);

export const IconRedo: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
  </SvgBase>
);

export const IconZoom: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </SvgBase>
);

export const IconGrid: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </SvgBase>
);

export const IconLayers: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </SvgBase>
);

export const IconEdit: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </SvgBase>
);

export const IconPalette: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </SvgBase>
);

export const IconBringFront: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="m18 15-6-6-6 6" />
    <path d="M6 6h12" />
  </SvgBase>
);

export const IconSendBack: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="m6 9 6 6 6-6" />
    <path d="M6 18h12" />
  </SvgBase>
);

export const IconTextSize: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M4 7V4h16v3" />
    <path d="M9 20h6" />
    <path d="M12 4v16" />
  </SvgBase>
);

export const IconDroplet: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </SvgBase>
);

export const IconFontFamily: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M4 20h4" />
    <path d="M14 20h6" />
    <path d="M6 14h6" />
    <path d="m3 20 6-16h2l6 16" />
    <path d="M18 10v10" />
    <path d="M18 14a3 3 0 1 0 3 3" />
  </SvgBase>
);

export const IconBoldStyle: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
  </SvgBase>
);

export const IconItalicStyle: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="19" y1="4" x2="10" y2="4" />
    <line x1="14" y1="20" x2="5" y2="20" />
    <line x1="15" y1="4" x2="9" y2="20" />
  </SvgBase>
);

export const IconStroke: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="m15 5 4 4" />
  </SvgBase>
);

export const IconCube3D: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.29 7 12 12 20.71 7" />
    <line x1="12" y1="22" x2="12" y2="12" />
  </SvgBase>
);

export const IconSquare: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
  </SvgBase>
);

export const IconCircle: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx="12" cy="12" r="8.5" />
  </SvgBase>
);

export const IconTriangle: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
  </SvgBase>
);

export const IconStar: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </SvgBase>
);

export const IconHeart: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </SvgBase>
);

export const IconTransparency: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2.5" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" strokeOpacity="0.6" />
  </SvgBase>
);

export const IconGradient: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M3 17 17 3" />
    <path d="M8 21 21 8" />
    <path d="M14 21 21 14" />
  </SvgBase>
);

export const IconSparkles: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
  </SvgBase>
);

export const IconSliders: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="2" y1="14" x2="6" y2="14" />
    <line x1="10" y1="8" x2="14" y2="8" />
    <line x1="18" y1="16" x2="22" y2="16" />
  </SvgBase>
);

export const IconCanvasFrame: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="22" y1="6" x2="2" y2="6" />
    <line x1="22" y1="18" x2="2" y2="18" />
    <line x1="6" y1="2" x2="6" y2="22" />
    <line x1="18" y1="2" x2="18" y2="22" />
  </SvgBase>
);

export const IconEye: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </SvgBase>
);

export const IconEyeOff: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </SvgBase>
);

export const IconLock: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </SvgBase>
);

export const IconUnlock: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
  </SvgBase>
);

export const IconClose: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </SvgBase>
);

export const IconChevronDown: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <polyline points="6 9 12 15 18 9" />
  </SvgBase>
);

export const IconChevronUp: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <polyline points="18 15 12 9 6 15" />
  </SvgBase>
);

export const IconUpload: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </SvgBase>
);

export const IconAlignLeft: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="15" y1="12" x2="3" y2="12" />
    <line x1="17" y1="18" x2="3" y2="18" />
  </SvgBase>
);

export const IconAlignCenter: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="17" y1="12" x2="7" y2="12" />
    <line x1="19" y1="18" x2="5" y2="18" />
  </SvgBase>
);

export const IconAlignRight: React.FC<IconProps> = (props) => (
  <SvgBase {...props}>
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="12" x2="9" y2="12" />
    <line x1="21" y1="18" x2="7" y2="18" />
  </SvgBase>
);

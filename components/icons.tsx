import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export const BeamsIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    {/* Crossed architectural steel I-beams */}
    <path d="M3 5h18M3 19h18" />
    <path d="M6 5v14M18 5v14" strokeDasharray="2 2" />
    <path d="M12 5v14" strokeWidth="2" />
    <path d="M9 9h6M9 15h6" strokeWidth="1" />
  </svg>
);

export const FrameIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    {/* Isometric timber wall framing */}
    <rect x="3" y="3" width="18" height="18" />
    <path d="M9 3v18M15 3v18" />
    <path d="M3 10h18M3 16h18" strokeDasharray="3 3" />
    <path d="M3 3l6 7 6-7 6 7" strokeWidth="1" />
  </svg>
);

export const AdditionIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    {/* Blueprint house addition/expansion showing wall extensions */}
    <path d="M4 20V10l8-6 8 6v10H4z" />
    <path d="M12 4v16" strokeDasharray="2 2" />
    <path d="M8 12h8v8H8z" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
    {/* Plus sign */}
    <path d="M18 15h4M20 13v4" strokeWidth="2" />
  </svg>
);

export const LeafIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    {/* Geometric eco leaf */}
    <path d="M12 2L2 12h10l8-8-8 8" />
    <path d="M12 22V12" strokeWidth="2" />
    <path d="M22 2L12 12" strokeWidth="1" />
    <path d="M6 18c0-3.3 2.7-6 6-6h8" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className, size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" />
  </svg>
);

export const YoutubeIcon: React.FC<IconProps> = ({ className, size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className, size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className, size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    {...props}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const ServiceIcon: React.FC<IconProps & { name: string }> = ({ name, ...props }) => {
  switch (name) {
    case 'beams':
      return <BeamsIcon {...props} />;
    case 'frame':
      return <FrameIcon {...props} />;
    case 'addition':
      return <AdditionIcon {...props} />;
    case 'leaf':
      return <LeafIcon {...props} />;
    default:
      return null;
  }
};

export const SocialIcon: React.FC<IconProps & { name: string }> = ({ name, ...props }) => {
  switch (name.toLowerCase()) {
    case 'instagram':
      return <InstagramIcon {...props} />;
    case 'youtube':
      return <YoutubeIcon {...props} />;
    case 'facebook':
      return <FacebookIcon {...props} />;
    default:
      return null;
  }
};

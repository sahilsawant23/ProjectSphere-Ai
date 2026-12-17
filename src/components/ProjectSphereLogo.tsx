import { useId } from 'react';

export type LogoVariant = 'primary' | 'compact' | 'navbar' | 'dashboard' | 'footer' | 'mono';
export type LogoTheme = 'auto' | 'dark' | 'light';

interface ProjectSphereLogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  animated?: boolean;
  showTagline?: boolean;
  size?: number;
  className?: string;
}

export function ProjectSphereLogo({
  variant = 'primary',
  theme = 'auto',
  showTagline = false,
  size,
  className = '',
}: ProjectSphereLogoProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `ps-clip-${uid}`;

  const iconOnly = variant === 'compact';
  const isMono = variant === 'mono';
  const dim =
    size ??
    (variant === 'primary'
      ? 36
      : variant === 'footer'
      ? 34
      : variant === 'navbar'
      ? 30
      : variant === 'dashboard'
      ? 30
      : 32);

  const wordColor =
    isMono
      ? theme === 'dark'
        ? 'text-white'
        : 'text-[#14181F]'
      : theme === 'dark'
      ? 'text-[#F2F4F7]'
      : theme === 'light'
      ? 'text-[#14181F]'
      : 'text-app-text';

  const taglineColor =
    theme === 'dark' ? 'text-[#A4ACB9]' : theme === 'light' ? 'text-[#4E5663]' : 'text-app-subtle';

  const ringStroke = isMono
    ? 'currentColor'
    : theme === 'dark'
    ? '#3B4454'
    : '#CBC6BA';

  const arcStroke = isMono
    ? 'currentColor'
    : theme === 'dark'
    ? '#4F83FF'
    : '#1D4ED8';

  const nodeColor = isMono
    ? 'currentColor'
    : theme === 'dark'
    ? '#EA7347'
    : '#C2410C';

  return (
    <span className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        aria-label="ProjectSphere Emblem"
      >
        <defs>
          <clipPath id={clipId}>
            <rect width="64" height="64" rx="14" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {/* Architectural outer frame */}
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="13"
            fill={isMono ? 'transparent' : theme === 'dark' ? '#191E26' : '#14181F'}
            stroke={isMono ? 'currentColor' : theme === 'dark' ? '#2A313D' : '#14181F'}
            strokeWidth="1.5"
          />

          {/* Precision latitude ring */}
          <circle
            cx="32"
            cy="32"
            r="21"
            stroke={isMono ? ringStroke : '#3B4454'}
            strokeWidth="1.4"
          />

          {/* Trajectory arc */}
          <path
            d="M15 44C21 28 36 17 50 18"
            stroke={arcStroke}
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Central sphere */}
          <circle
            cx="32"
            cy="32"
            r="12"
            fill={isMono ? 'currentColor' : theme === 'dark' ? '#4F83FF' : '#1D4ED8'}
          />

          {/* Crisp geometric 'P' aperture */}
          <path
            d="M27.8 39V25h5.1c3 0 4.8 1.5 4.8 4.1s-1.8 4.1-4.8 4.1h-2.4V39h-2.7zm2.7-7.9h2.2c1.4 0 2.2-.7 2.2-1.9s-.8-1.9-2.2-1.9h-2.2v3.8z"
            fill={isMono ? (theme === 'dark' ? '#14181F' : '#FFFFFF') : '#F8F7F4'}
          />

          {/* Terracotta calibration node */}
          <circle cx="50" cy="18" r="2.8" fill={nodeColor} />
        </g>
      </svg>

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight ${
              variant === 'primary' || variant === 'footer' ? 'text-[17px]' : 'text-[15px]'
            } ${wordColor}`}
          >
            <span>Project</span>
            <span className={isMono ? '' : 'text-brand-primary'}>Sphere</span>
          </span>
          {(showTagline || variant === 'footer') && (
            <span className={`text-[10.5px] font-medium mt-1 tracking-normal ${taglineColor}`}>
              Academic Capstone Engineering & Review
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export function ProjectSphereLoader({ label = 'Loading workspace...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <ProjectSphereLogo variant="compact" size={40} />
      <span className="text-xs font-medium text-app-muted">{label}</span>
    </div>
  );
}

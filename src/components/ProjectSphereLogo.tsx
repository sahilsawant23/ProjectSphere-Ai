import { useId } from 'react';
import { motion } from 'framer-motion';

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
  animated = true,
  showTagline = false,
  size,
  className = '',
}: ProjectSphereLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ps-grad-${uid}`;
  const glowId = `ps-glow-${uid}`;

  const iconOnly = variant === 'compact';
  const isMono = variant === 'mono';
  const dim =
    size ??
    (variant === 'primary'
      ? 40
      : variant === 'footer'
      ? 38
      : variant === 'navbar'
      ? 32
      : variant === 'dashboard'
      ? 32
      : 34);

  const wordColor =
    isMono
      ? theme === 'dark'
        ? 'text-white'
        : 'text-[#172033]'
      : theme === 'dark'
      ? 'text-white'
      : theme === 'light'
      ? 'text-[#172033]'
      : 'text-app-text';

  const taglineColor =
    theme === 'dark' ? 'text-slate-300' : theme === 'light' ? 'text-[#64748B]' : 'text-app-subtle';

  return (
    <span className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      <motion.svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        whileHover={animated ? { scale: 1.06 } : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="shrink-0"
        aria-label="ProjectSphere Orbital Mark"
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isMono ? 'currentColor' : '#635BFF'} />
            <stop offset="55%" stopColor={isMono ? 'currentColor' : '#3478F6'} />
            <stop offset="100%" stopColor={isMono ? 'currentColor' : '#42DDF5'} />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isMono ? 'currentColor' : '#42DDF5'} stopOpacity="0.28" />
            <stop offset="100%" stopColor={isMono ? 'currentColor' : '#635BFF'} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft halo behind central sphere */}
        <circle cx="32" cy="32" r="28" fill={`url(#${glowId})`} />

        {/* Outer dashed orbital ring (subtle rotation) */}
        <g
          className={animated ? 'animate-orbit' : ''}
          style={{ transformOrigin: '32px 32px' }}
        >
          <circle
            cx="32"
            cy="32"
            r="24.5"
            stroke={`url(#${gradId})`}
            strokeWidth="1.8"
            strokeDasharray="10 5"
            strokeOpacity="0.85"
          />
          <circle cx="32" cy="7.5" r="2.7" fill={isMono ? 'currentColor' : '#42DDF5'} />
          <circle cx="53.2" cy="44.2" r="2.5" fill={isMono ? 'currentColor' : '#A78BFA'} />
          <circle cx="10.8" cy="44.2" r="2.3" fill={isMono ? 'currentColor' : '#3478F6'} />
        </g>

        {/* Secondary tilted elliptical collaboration orbit */}
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="11.5"
          transform="rotate(-26 32 32)"
          stroke={isMono ? 'currentColor' : '#42DDF5'}
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />

        {/* Sequentially illuminating AI connection nodes */}
        <motion.circle
          cx="51"
          cy="21"
          r="2.9"
          fill={isMono ? 'currentColor' : '#42DDF5'}
          animate={animated ? { opacity: [0.45, 1, 0.45], scale: [0.9, 1.2, 0.9] } : undefined}
          transition={{ duration: 2.6, repeat: Infinity, delay: 0 }}
        />
        <motion.circle
          cx="13"
          cy="43"
          r="2.6"
          fill={isMono ? 'currentColor' : '#A78BFA'}
          animate={animated ? { opacity: [0.45, 1, 0.45], scale: [0.9, 1.2, 0.9] } : undefined}
          transition={{ duration: 2.6, repeat: Infinity, delay: 0.9 }}
        />

        {/* Central Sphere */}
        <circle cx="32" cy="32" r="13.5" fill={`url(#${gradId})`} />

        {/* Integrated geometric 'P' cut with clean architectural precision */}
        <path
          d="M27.3 40.5V23.5h5.8c3.6 0 5.9 1.9 5.9 4.9s-2.3 4.9-5.9 4.9h-2.8v7.2h-3zm3-9.8h2.6c1.8 0 2.9-.8 2.9-2.3s-1.1-2.3-2.9-2.3h-2.6v4.6z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className={`font-display font-extrabold tracking-tight ${variant === 'primary' || variant === 'footer' ? 'text-lg' : 'text-[15px]'} ${wordColor}`}>
            <span>Project</span>
            <span className={isMono ? '' : 'inline-block gradient-text'}>Sphere</span>
          </span>
          {(showTagline || variant === 'footer') && (
            <span className={`text-[10px] font-medium mt-1 ${taglineColor}`}>
              Where Ideas Connect. Projects Evolve. Innovation Happens.
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export function ProjectSphereLoader({ label = 'Orchestrating workspace...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <ProjectSphereLogo variant="compact" size={48} animated />
      <span className="text-xs font-medium text-app-muted">{label}</span>
    </div>
  );
}

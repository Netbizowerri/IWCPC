import { useState } from 'react';
import type { Department } from '../data/instituteData';

interface DepartmentVisualProps {
  department: Department;
  className?: string;
  aspectClassName?: string;
}

export function DepartmentVisual({
  department,
  className = '',
  aspectClassName = 'aspect-[16/10]',
}: DepartmentVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!department.image || failed) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-[#004E85] via-[#0065A8] to-[#0B3058] ${aspectClassName} ${className}`}
        role="img"
        aria-label={department.imageAlt}
      >
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`grid-${department.id}`}
              width="52"
              height="52"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 52 0 L 0 0 0 52"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id={`glow-${department.id}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#60B2FF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#003866" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="800" height="500" fill={`url(#grid-${department.id})`} />
          <rect width="800" height="500" fill={`url(#glow-${department.id})`} />

          {/* Meridian and strategic rings */}
          <g fill="none" stroke="#DCEBFF" strokeOpacity="0.28" strokeWidth="1.2">
            <circle cx="400" cy="250" r="185" />
            <circle cx="400" cy="250" r="130" strokeDasharray="5 7" />
            <circle cx="400" cy="250" r="72" />
            <ellipse cx="400" cy="250" rx="185" ry="62" strokeOpacity="0.22" />
          </g>

          {/* Subtle crosshair */}
          <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1">
            <line x1="160" y1="250" x2="640" y2="250" />
            <line x1="400" y1="40" x2="400" y2="460" />
          </g>

          {/* Accent diamond */}
          <polygon
            points="400,218 432,250 400,282 368,250"
            fill="#EC6A1E"
            fillOpacity="0.88"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
          <circle cx="400" cy="250" r="5" fill="#FFFFFF" />

          <g fill="#DCEBFF" fillOpacity="0.78" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" letterSpacing="2">
            <text x="36" y="42">DEPT {department.code}</text>
            <text x="580" y="42">STRATEGIC STUDIES</text>
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00325A]/90 via-[#00325A]/30 to-transparent px-5 pb-5 pt-10">
          <p className="font-display text-lg font-bold text-white">
            {department.shortTitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#DCEBFF] ${aspectClassName} ${className}`}
    >
      <img
        src={department.image}
        alt={department.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}

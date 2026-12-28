export function HeroPattern() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient sky and warm accent light blooms */}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#7EC4FF]/30 blur-3xl" />
      <div className="absolute bottom-[-6rem] right-[18%] h-72 w-72 rounded-full bg-[#EC6A1E]/18 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#00345C]/45 blur-3xl" />

      {/* Seamless interlocking diplomatic diamond lattice */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.26]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{
          maskImage:
            'radial-gradient(ellipse 90% 100% at 78% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.06) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 100% at 78% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.06) 100%)',
        }}
      >
        <defs>
          <pattern
            id="iwcpc-hero-lattice"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer diamond */}
            <path
              d="M32 0 L64 32 L32 64 L0 32 Z"
              fill="none"
              stroke="#DCEBFF"
              strokeWidth="0.75"
              strokeOpacity="0.65"
            />
            {/* Inner stepped diamond */}
            <path
              d="M32 14 L50 32 L32 50 L14 32 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="0.6"
              strokeOpacity="0.5"
            />
            {/* Fine cross hairlines */}
            <path
              d="M0 0 L64 64 M64 0 L0 64"
              stroke="#C4E0FF"
              strokeWidth="0.4"
              strokeOpacity="0.32"
            />
            {/* Subtle luminous corner & center nodes */}
            <circle cx="32" cy="32" r="1.4" fill="#FFFFFF" fillOpacity="0.7" />
            <circle cx="32" cy="0" r="1.1" fill="#C4E0FF" fillOpacity="0.65" />
            <circle cx="0" cy="32" r="1.1" fill="#C4E0FF" fillOpacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iwcpc-hero-lattice)" />
      </svg>

      {/* Architectural globe meridian motif echoing the IWCPC emblem */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -right-28 top-1/2 hidden h-[580px] w-[580px] -translate-y-1/2 md:block lg:-right-12 lg:h-[660px] lg:w-[660px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="globe-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9ED2FF" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#0E7AC4" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0065A8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="300" r="280" fill="url(#globe-halo)" />

        {/* Concentric orbital rings */}
        <circle
          cx="300"
          cy="300"
          r="258"
          stroke="#DCEBFF"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <circle
          cx="300"
          cy="300"
          r="208"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <circle
          cx="300"
          cy="300"
          r="152"
          stroke="#DCEBFF"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        <circle
          cx="300"
          cy="300"
          r="92"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="0.9"
          strokeDasharray="6 6"
        />

        {/* Globe latitude and longitude ellipses */}
        <ellipse
          cx="300"
          cy="300"
          rx="208"
          ry="74"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="208"
          ry="140"
          stroke="#C4E0FF"
          strokeOpacity="0.14"
          strokeWidth="0.9"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="86"
          ry="208"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="148"
          ry="208"
          stroke="#C4E0FF"
          strokeOpacity="0.14"
          strokeWidth="0.9"
        />

        {/* Meridian axes */}
        <line
          x1="40"
          y1="300"
          x2="560"
          y2="300"
          stroke="#DCEBFF"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
        <line
          x1="300"
          y1="40"
          x2="300"
          y2="560"
          stroke="#DCEBFF"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />

        {/* Delicate olive-arc accent sweeps */}
        <path
          d="M118 418 C176 476, 240 504, 300 508"
          stroke="#EC6A1E"
          strokeOpacity="0.48"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M482 182 C424 124, 360 96, 300 92"
          stroke="#DCEBFF"
          strokeOpacity="0.42"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Subtle geometric coordinate nodes */}
        <circle cx="300" cy="92" r="4" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="482" cy="182" r="3.2" fill="#C4E0FF" fillOpacity="0.6" />
        <circle cx="300" cy="508" r="4" fill="#EC6A1E" fillOpacity="0.72" />
        <circle cx="118" cy="418" r="3" fill="#EC6A1E" fillOpacity="0.52" />
        <circle cx="386" cy="226" r="2.6" fill="#FFFFFF" fillOpacity="0.7" />
        <circle cx="214" cy="374" r="2.6" fill="#FFFFFF" fillOpacity="0.55" />

        {/* Centered emblem diamond reticle */}
        <polygon
          points="300,278 322,300 300,322 278,300"
          fill="#004E85"
          fillOpacity="0.32"
          stroke="#FFFFFF"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
        <circle cx="300" cy="300" r="3.5" fill="#EC6A1E" fillOpacity="0.85" />
      </svg>

      {/* Subtle top specular hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  );
}

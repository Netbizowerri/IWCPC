export function IwcpcLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 44"
        className="h-8 w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="iwcpc-globe" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#35A4E8" />
            <stop offset="65%" stopColor="#0065A8" />
            <stop offset="100%" stopColor="#003866" />
          </radialGradient>
        </defs>
        {/* Left laurel wing */}
        <path
          d="M20 35C12 31 8 23 8 15C12 18 15 22 18 27"
          fill="none"
          stroke="#0065A8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M22 37C11 35 4 27 3 19C8 21 12 24 17 30"
          fill="none"
          stroke="#0E7AC4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Right laurel wing */}
        <path
          d="M44 35C52 31 56 23 56 15C52 18 49 22 46 27"
          fill="none"
          stroke="#0065A8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M42 37C53 35 60 27 61 19C56 21 52 24 47 30"
          fill="none"
          stroke="#0E7AC4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Globe core */}
        <circle cx="32" cy="19" r="12.5" fill="url(#iwcpc-globe)" />
        <ellipse
          cx="32"
          cy="19"
          rx="12.5"
          ry="4.8"
          fill="none"
          stroke="#DCEBFF"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <ellipse
          cx="32"
          cy="19"
          rx="5.4"
          ry="12.5"
          fill="none"
          stroke="#DCEBFF"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        {/* Embracing peace hands base arc */}
        <path
          d="M14 29C19 36 25 39 32 39C39 39 45 36 50 29"
          fill="none"
          stroke="#0065A8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-xl font-extrabold tracking-tight text-[#0065A8] whitespace-nowrap">
        IWCPC
      </span>
    </span>
  );
}

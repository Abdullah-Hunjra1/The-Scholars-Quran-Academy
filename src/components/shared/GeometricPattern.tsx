interface GeometricPatternProps {
  className?: string;
  patternId?: string;
}

export function GeometricPattern({
  className = "text-gold-500/10",
  patternId = "islamic-star-pattern",
}: GeometricPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          {/* Central 8-pointed star */}
          <g transform="translate(40 40)">
            <rect
              x="-12"
              y="-12"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <rect
              x="-12"
              y="-12"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              transform="rotate(45)"
            />
            <circle
              r="4"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </g>

          {/* Corner quarter motifs to seamless-tile */}
          <g transform="translate(0 0)">
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              transform="rotate(45)"
            />
          </g>
          <g transform="translate(80 0)">
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              transform="rotate(45)"
            />
          </g>
          <g transform="translate(0 80)">
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              transform="rotate(45)"
            />
          </g>
          <g transform="translate(80 80)">
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              transform="rotate(45)"
            />
          </g>

          {/* Subtle grid connective lines */}
          <path
            d="M 40 0 L 40 80 M 0 40 L 80 40"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2 6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

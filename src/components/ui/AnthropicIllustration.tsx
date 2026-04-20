interface Props {
  className?: string;
}

export function AnthropicIllustration({ className }: Props) {
  return (
    <svg
      viewBox="0 0 320 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <defs>
        <pattern
          id="stipple"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="0.55" fill="#1a1a1a" opacity="0.55" />
        </pattern>
        <pattern
          id="stipple-orange"
          width="3.5"
          height="3.5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="0.55" fill="#e07a3a" />
        </pattern>
      </defs>

      <circle
        cx="170"
        cy="108"
        r="58"
        fill="url(#stipple-orange)"
        opacity="0.9"
      />
      <circle
        cx="170"
        cy="108"
        r="58"
        className="hatch-line"
        strokeWidth="1.5"
      />
      <path
        d="M 140 85 Q 170 60 200 85"
        className="hatch-thin"
      />

      <g transform="translate(50, 40)">
        <rect width="46" height="46" className="hatch-line" rx="4" />
        <line x1="10" y1="14" x2="36" y2="14" className="hatch-thin" />
        <line x1="10" y1="22" x2="30" y2="22" className="hatch-thin" />
        <line x1="10" y1="30" x2="34" y2="30" className="hatch-thin" />
        <line x1="10" y1="38" x2="24" y2="38" className="hatch-thin" />
      </g>

      <path d="M 100 65 Q 120 80 135 90" className="dash-line" />

      <g transform="translate(242, 36)">
        <polygon
          points="20,0 40,36 0,36"
          fill="url(#stipple)"
          opacity="0.85"
        />
        <polygon points="20,0 40,36 0,36" className="hatch-line" />
      </g>

      <path d="M 225 165 Q 248 172 268 165" className="dash-line" />

      <g transform="translate(48, 148)">
        <circle cx="22" cy="22" r="22" className="hatch-line" />
        <circle cx="22" cy="22" r="12" className="hatch-thin" />
        <circle cx="22" cy="22" r="3" fill="#e07a3a" />
      </g>

      <path d="M 88 168 Q 108 148 130 148" className="dash-line" />

      <g transform="translate(262, 146)">
        <rect width="38" height="38" rx="19" className="hatch-line" />
        <line x1="12" y1="19" x2="26" y2="19" className="hatch-line" strokeWidth="1.5" />
        <line x1="19" y1="12" x2="19" y2="26" className="hatch-line" strokeWidth="1.5" />
      </g>

      <g className="drift">
        <circle cx="22" cy="105" r="2.5" fill="#e07a3a" />
      </g>
      <circle cx="300" cy="95" r="1.5" fill="#1a1a1a" opacity="0.6" />
      <circle cx="155" cy="200" r="1.5" fill="#1a1a1a" opacity="0.6" />
      <circle cx="80" cy="200" r="1" fill="#e07a3a" />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'mark' | 'emblem';
  tone?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({
  variant = 'emblem',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  const ink = tone === 'light' ? '#FAF8F2' : '#111110';
  const accent = tone === 'light' ? '#F2C94C' : '#111110';
  const leafFill = tone === 'light' ? '#F2C94C' : '#111110';
  const leafVein = tone === 'light' ? '#111110' : '#F2C94C';

  if (variant === 'mark') {
    return (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Four Seasons Exteriors emblem"
        className={className}
      >
        <circle cx="22" cy="22" r="21" fill="#111110" />
        {/* Architectural roofline */}
        <path
          d="M11 21.5L22 12L33 21.5"
          stroke="#FAF8F2"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* 4-pane window */}
        <rect x="18.2" y="18.5" width="3.1" height="3.1" rx="0.4" fill="#F2C94C" />
        <rect x="22.7" y="18.5" width="3.1" height="3.1" rx="0.4" fill="#F2C94C" />
        <rect x="18.2" y="23" width="3.1" height="3.1" rx="0.4" fill="#F2C94C" />
        <rect x="22.7" y="23" width="3.1" height="3.1" rx="0.4" fill="#F2C94C" />
        {/* Bottom chevron */}
        <path
          d="M13.5 29.5L22 34L30.5 29.5"
          stroke="#F2C94C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Four Seasons Exteriors LLC logo"
      className={className}
    >
      {/* Outer Roof Gable Chevron (Double Architectural Line) */}
      <path
        d="M84 52L130 16L176 52"
        stroke={ink}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 75L130 26L194 75"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left & Right Vertical Frame Posts */}
      <path
        d="M66 75V99"
        stroke={ink}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M194 75V99"
        stroke={ink}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Centered 4-Pane Window beneath roof peak */}
      <g fill={ink}>
        <rect x="120.5" y="42" width="8.5" height="8.5" rx="0.8" />
        <rect x="131" y="42" width="8.5" height="8.5" rx="0.8" />
        <rect x="120.5" y="52.5" width="8.5" height="8.5" rx="0.8" />
        <rect x="131" y="52.5" width="8.5" height="8.5" rx="0.8" />
      </g>

      {/* Left Botanical Leaves */}
      <g>
        <path
          d="M58 70C46 57 46 39 58 29C70 39 70 57 58 70Z"
          fill={leafFill}
        />
        <path
          d="M58 68V34"
          stroke={leafVein}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M55 95C37 88 28 73 34 57C50 61 59 77 55 95Z"
          fill={leafFill}
        />
        <path
          d="M53 92L37 62"
          stroke={leafVein}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Right Botanical Leaves */}
      <g>
        <path
          d="M202 70C190 57 190 39 202 29C214 39 214 57 202 70Z"
          fill={leafFill}
        />
        <path
          d="M202 68V34"
          stroke={leafVein}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M205 95C201 77 210 61 226 57C232 73 223 88 205 95Z"
          fill={leafFill}
        />
        <path
          d="M207 92L223 62"
          stroke={leafVein}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Primary Wordmark: FOUR SEASONS EXTERIORS */}
      <text
        x="130"
        y="99"
        textAnchor="middle"
        fill={ink}
        fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="36"
        letterSpacing="4"
      >
        FOUR
      </text>
      <text
        x="130"
        y="134"
        textAnchor="middle"
        fill={ink}
        fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="34"
        letterSpacing="3.5"
      >
        SEASONS
      </text>
      <text
        x="130"
        y="158"
        textAnchor="middle"
        fill={accent}
        fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
        fontWeight="600"
        fontSize="14.5"
        letterSpacing="6.5"
      >
        EXTERIORS
      </text>

      {/* Side Lower Corner Brackets */}
      <path
        d="M44 146V172C44 176 47 178 52 178"
        stroke={ink}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M216 146V172C216 176 213 178 208 178"
        stroke={ink}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Four Seasonal Icons Row: Sun, Snowflake, Leaf, Maple */}
      {/* 1. Summer Sun */}
      <g transform="translate(86, 178)" stroke={ink} strokeWidth="1.8" strokeLinecap="round">
        <circle cx="0" cy="0" r="4.8" fill={accent} stroke={ink} strokeWidth="1.5" />
        <line x1="0" y1="-9.5" x2="0" y2="-7.2" />
        <line x1="0" y1="7.2" x2="0" y2="9.5" />
        <line x1="-9.5" y1="0" x2="-7.2" y2="0" />
        <line x1="7.2" y1="0" x2="9.5" y2="0" />
        <line x1="-6.7" y1="-6.7" x2="-5.1" y2="-5.1" />
        <line x1="5.1" y1="5.1" x2="6.7" y2="6.7" />
        <line x1="-6.7" y1="6.7" x2="-5.1" y2="5.1" />
        <line x1="5.1" y1="-5.1" x2="6.7" y2="-6.7" />
      </g>

      {/* 2. Winter Snowflake */}
      <g transform="translate(116, 178)" stroke={ink} strokeWidth="1.7" strokeLinecap="round">
        <line x1="0" y1="-9" x2="0" y2="9" />
        <line x1="-7.8" y1="-4.5" x2="7.8" y2="4.5" />
        <line x1="-7.8" y1="4.5" x2="7.8" y2="-4.5" />
        <path d="M-2.4 -6.8L0 -4.8L2.4 -6.8" />
        <path d="M-2.4 6.8L0 4.8L2.4 6.8" />
      </g>

      {/* 3. Spring Leaf */}
      <g transform="translate(145, 178)">
        <path
          d="M0 8C-6 4 -7 -4 0 -9C7 -4 6 4 0 8Z"
          fill={leafFill}
        />
        <path
          d="M0 9V-6"
          stroke={leafVein}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      {/* 4. Autumn Maple Leaf */}
      <g transform="translate(174, 178)" fill={ink}>
        <path d="M0 -9.5L2.4 -4.5L7.5 -5.8L5.2 -0.8L8.8 2.2L3.8 3.2L4.2 6.5L0.9 5.2V9.2H-0.9V5.2L-4.2 6.5L-3.8 3.2L-8.8 2.2L-5.2 -0.8L-7.5 -5.8L-2.4 -4.5L0 -9.5Z" />
      </g>

      {/* Bottom V-Chevron Frame */}
      <path
        d="M74 185L130 211L186 185"
        stroke={ink}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 182L130 203L176 182"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

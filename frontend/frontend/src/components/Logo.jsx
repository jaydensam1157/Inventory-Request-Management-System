const Logo = ({ size = 36 }) => (
  <svg className="logo" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#16a36a" />
        <stop offset="100%" stopColor="#0b4d38" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="14" fill="url(#logo-gradient)" />
    <polygon points="24,9 31,20 17,20" fill="#ffffff" />
    <polygon points="24,15 34,28 14,28" fill="#ffffff" />
    <polygon points="24,23 37,37 11,37" fill="#ffffff" />
    <rect x="21" y="37" width="6" height="5" fill="#fcd34d" />
    <circle cx="24" cy="8" r="3" fill="#fcd34d" />
  </svg>
);

export default Logo;

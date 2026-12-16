const baubles = [
  { x: 88, y: 78, c: '#ef4444' },
  { x: 116, y: 96, c: '#facc15' },
  { x: 74, y: 128, c: '#38bdf8' },
  { x: 108, y: 140, c: '#ef4444' },
  { x: 138, y: 168, c: '#facc15' },
  { x: 62, y: 178, c: '#f472b6' },
  { x: 100, y: 186, c: '#38bdf8' },
  { x: 40, y: 198, c: '#facc15' },
  { x: 158, y: 196, c: '#ef4444' },
];

const ChristmasTree = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 200 270" aria-hidden="true">
    <defs>
      <linearGradient id="tree-green" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="#0f7a52" />
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="252" rx="86" ry="12" fill="rgba(255,255,255,0.85)" />
    <rect x="88" y="212" width="24" height="34" rx="3" fill="#92400e" />
    <polygon points="100,100 178,212 22,212" fill="url(#tree-green)" />
    <polygon points="100,62 160,156 40,156" fill="url(#tree-green)" />
    <polygon points="100,28 142,102 58,102" fill="url(#tree-green)" />
    <path d="M62 98 Q100 118 138 98" stroke="#fde68a" strokeWidth="3" fill="none" strokeDasharray="2 6" strokeLinecap="round" />
    <path d="M46 152 Q100 178 154 152" stroke="#fde68a" strokeWidth="3" fill="none" strokeDasharray="2 6" strokeLinecap="round" />
    {baubles.map((bauble, index) => (
      <circle
        key={index}
        className="bauble"
        cx={bauble.x}
        cy={bauble.y}
        r="6"
        fill={bauble.c}
        style={{ '--d': `${index * 0.28}s` }}
      />
    ))}
    <polygon
      className="tree-star"
      points="100,2 106,18 123,18 109,28 114,45 100,35 86,45 91,28 77,18 94,18"
      fill="#facc15"
    />
    <rect x="30" y="228" width="26" height="22" rx="3" fill="#dc2626" />
    <rect x="41" y="228" width="4" height="22" fill="#fde68a" />
    <rect x="144" y="232" width="30" height="18" rx="3" fill="#2563eb" />
    <rect x="156" y="232" width="4" height="18" fill="#fde68a" />
    <rect x="62" y="236" width="20" height="14" rx="3" fill="#f59e0b" />
    <rect x="70" y="236" width="4" height="14" fill="#ffffff" />
  </svg>
);

export default ChristmasTree;

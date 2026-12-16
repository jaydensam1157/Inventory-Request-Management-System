const SantaHat = ({ size = 22 }) => (
  <svg className="santa-hat" width={size} height={size} viewBox="0 0 32 28" aria-hidden="true">
    <path d="M4 22 C6 8 16 2 26 6 C22 8 20 14 21 22 Z" fill="#dc2626" />
    <rect x="2" y="20" width="22" height="6" rx="3" fill="#ffffff" />
    <circle cx="27" cy="6" r="3.6" fill="#ffffff" />
  </svg>
);

export default SantaHat;

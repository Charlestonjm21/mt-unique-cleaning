export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="M & T Unique Cleaning"
    >
      {/* Teal circle background */}
      <circle cx="50" cy="50" r="48" fill="#7BA89E" />
      {/* House silhouette in cream/yellow */}
      <g fill="#F4E96B">
        {/* Roof */}
        <path d="M50 22 L78 44 L75 44 L75 46 L25 46 L25 44 L22 44 Z" />
        {/* Chimney */}
        <rect x="62" y="28" width="6" height="10" />
        {/* Body */}
        <path d="M30 46 L70 46 L70 78 L30 78 Z" />
      </g>
      {/* Door and windows cut out */}
      <g fill="#7BA89E">
        {/* Door */}
        <rect x="44" y="60" width="8" height="18" rx="1" />
        {/* Window left */}
        <rect x="36" y="54" width="5" height="8" />
        {/* Window right */}
        <rect x="56" y="54" width="5" height="8" />
      </g>
    </svg>
  );
}

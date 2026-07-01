const GalleryArt = ({ item, index, className = "" }) => (
  <svg
    viewBox="0 0 800 600"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`g-bg-${index}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor={item.palette[0]} />
        <stop offset="100%" stopColor={item.palette[1]} />
      </linearGradient>
      <radialGradient id={`g-light-${index}`} cx="0.7" cy="0.2" r="0.5">
        <stop offset="0%" stopColor={item.palette[3]} stopOpacity="0.6" />
        <stop offset="100%" stopColor={item.palette[3]} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill={`url(#g-bg-${index})`} />
    <rect width="800" height="600" fill={`url(#g-light-${index})`} />
    {index % 3 === 0 && (
      <g>
        <rect x="60" y="100" width="280" height="440" fill={item.palette[1]} opacity="0.7" />
        <rect x="360" y="220" width="380" height="320" fill={item.palette[3]} opacity="0.25" />
        <circle cx="600" cy="180" r="60" fill={item.palette[2]} opacity="0.7" />
      </g>
    )}
    {index % 3 === 1 && (
      <g>
        <rect x="0" y="360" width="800" height="240" fill={item.palette[1]} opacity="0.85" />
        <rect x="80" y="120" width="640" height="240" fill={item.palette[3]} opacity="0.18" />
        <line x1="80" y1="360" x2="720" y2="360" stroke={item.palette[4]} strokeOpacity="0.5" />
        <rect x="120" y="180" width="160" height="160" fill={item.palette[2]} opacity="0.55" />
        <rect x="320" y="200" width="180" height="140" fill={item.palette[2]} opacity="0.35" />
        <rect x="540" y="170" width="160" height="170" fill={item.palette[2]} opacity="0.55" />
      </g>
    )}
    {index % 3 === 2 && (
      <g>
        <path d="M0 460 Q200 380 400 440 T800 420 L800 600 L0 600 Z" fill={item.palette[1]} opacity="0.85" />
        <path d="M0 500 Q200 430 400 480 T800 460 L800 600 L0 600 Z" fill={item.palette[2]} opacity="0.5" />
        <circle cx="640" cy="140" r="80" fill={item.palette[3]} opacity="0.4" />
      </g>
    )}
    <g transform="translate(60,520)">
      {item.palette.map((c, j) => (
        <rect
          key={j}
          x={j * 28}
          y={0}
          width={20}
          height={20}
          fill={c}
          stroke="rgba(37,35,31,0.3)"
          strokeWidth="0.5"
        />
      ))}
    </g>
  </svg>
);

export default GalleryArt;
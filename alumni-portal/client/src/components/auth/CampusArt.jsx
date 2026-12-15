// Little campus scene for the white panel: main hall, a tree, a stack of books and a floating cap.
export default function CampusArt() {
  return (
    <svg className="access-scene" viewBox="0 0 360 300" role="img" aria-label="A campus hall with a tree, books and a graduation cap">
      <circle cx="188" cy="144" r="134" fill="#dcebe4" />
      <circle cx="196" cy="150" r="96" fill="#cde2d9" />
      <circle cx="120" cy="70" r="26" fill="#e9f3ee" />

      {/* soft bubbles */}
      <g fill="#ffffff" opacity=".7">
        <circle cx="82" cy="104" r="9" />
        <circle cx="306" cy="150" r="7" />
        <circle cx="258" cy="212" r="5" />
        <circle cx="64" cy="168" r="5" />
        <circle cx="228" cy="30" r="6" />
      </g>

      {/* ground */}
      <ellipse cx="190" cy="236" rx="120" ry="14" fill="#f4f9f6" />

      {/* hall */}
      <rect x="128" y="136" width="124" height="94" rx="3" fill="#fbfdfc" stroke="#b7cdc3" strokeWidth="1.5" />
      <polygon points="118,138 190,86 262,138" fill="#2f5648" />
      <polygon points="136,138 190,100 244,138" fill="#3a6857" />
      <circle cx="190" cy="120" r="10" fill="#fbfdfc" stroke="#d5a42c" strokeWidth="2.5" />
      <path d="M190 113v7l5 3" stroke="#2f5648" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g fill="#dbe8e1" stroke="#b7cdc3" strokeWidth="1">
        <rect x="138" y="146" width="10" height="76" rx="2" />
        <rect x="160" y="146" width="10" height="76" rx="2" />
        <rect x="210" y="146" width="10" height="76" rx="2" />
        <rect x="232" y="146" width="10" height="76" rx="2" />
      </g>
      <rect x="180" y="176" width="20" height="46" rx="10" fill="#d5a42c" />
      <rect x="122" y="224" width="136" height="8" rx="2" fill="#c7d9d0" />
      <rect x="114" y="231" width="152" height="7" rx="2" fill="#b7cdc3" />

      {/* tree */}
      <path d="M64 238c-20-42 6-84 40-96 20 36 12 78-18 98z" fill="#5d9a7f" />
      <path d="M86 240c-2-36 6-68 18-98" stroke="#3f7563" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M86 214c-9-4-14-10-17-17M88 192c9-4 14-9 17-16" stroke="#3f7563" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* books */}
      <g>
        <rect x="262" y="214" width="56" height="12" rx="2" fill="#d5a42c" />
        <rect x="268" y="202" width="48" height="12" rx="2" fill="#2f5648" />
        <rect x="264" y="190" width="52" height="12" rx="2" fill="#f1f6f3" stroke="#b7cdc3" strokeWidth="1" />
        <rect x="272" y="194" width="22" height="2.5" rx="1" fill="#b7cdc3" />
      </g>

      {/* floating cap */}
      <g transform="rotate(-8 292 62)">
        <path d="M262 74v18c0 8 14 14 30 14s30-6 30-14V74l-30 10z" fill="#1f3d34" />
        <polygon points="292,44 346,64 292,84 238,64" fill="#274a3d" />
        <path d="M346 64v26" stroke="#d5a42c" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="346" cy="93" r="4.5" fill="#d5a42c" />
      </g>

      {/* sparkles */}
      <g stroke="#d5a42c" strokeWidth="2" strokeLinecap="round">
        <path d="M54 56v10M49 61h10" />
        <path d="M318 118v8M314 122h8" />
        <path d="M232 262v8M228 266h8" />
      </g>
    </svg>
  );
}

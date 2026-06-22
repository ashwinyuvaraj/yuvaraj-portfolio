/**
 * Generative tile art for the gallery — abstract circuit/signal motifs
 * per category, in the locked brand palette. Avoids external image
 * dependencies entirely, so the gallery always renders cleanly on Netlify.
 */
const PALETTE = ['#CCCCFF', '#A3A3CC', '#5C5C99', '#292966'];

function seedFrom(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export default function GalleryTile({ seed, category }) {
  const s = seedFrom(seed);
  const rand = (n, offset = 0) => ((s + offset) % n);

  const nodes = Array.from({ length: 5 + (rand(3, 1)) }, (_, i) => ({
    cx: 20 + rand(260, i * 7),
    cy: 20 + rand(180, i * 13),
    r: 3 + rand(5, i * 3),
    fill: PALETTE[rand(4, i * 5)],
  }));

  const lines = nodes.slice(0, -1).map((n, i) => {
    const next = nodes[i + 1];
    return { x1: n.cx, y1: n.cy, x2: next.cx, y2: next.cy };
  });

  return (
    <svg viewBox="0 0 280 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="280" height="200" fill="#292966" />
      <rect width="280" height="200" fill="url(#grid)" opacity="0.5" />
      <defs>
        <pattern id={`grid-${seed}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#5C5C99" strokeWidth="0.5" opacity="0.3" />
        </pattern>
        <linearGradient id={`fade-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C5C99" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#292966" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="280" height="200" fill={`url(#grid-${seed})`} />
      <rect width="280" height="200" fill={`url(#fade-${seed})`} />
      {lines.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#A3A3CC" strokeWidth="1" opacity="0.5" />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} opacity="0.9" />
      ))}
      <text x="16" y="180" fontFamily="monospace" fontSize="10" fill="#CCCCFF" opacity="0.7" letterSpacing="1">
        {category.toUpperCase()}
      </text>
    </svg>
  );
}

import { getWorldMap } from "@/lib/data";

const serif = { fontFamily: "var(--font-playfair), Georgia, serif" };
const italic = { fontFamily: "var(--font-cormorant), Georgia, serif", fontStyle: "italic" };

/**
 * Illustrated slide-1 scene: marble podium with WRAQAH products, aloe slices,
 * frangipani, and a faded world map with a plane and gold trail.
 * Pure SVG (no network requests) so it renders instantly as the hero.
 * Replace with a photo composite by giving the hero banner an `image`.
 */
export function HeroPodiumScene({ className }: { className?: string }) {
  const map = getWorldMap();
  // World map box inside the scene, and India's projected position in it.
  const box = { x: 40, y: 0, w: 660, h: (660 * map.height) / map.width };
  const [ix, iy] = map.pins[map.origin];
  const india = { x: box.x + (ix / map.width) * box.w, y: box.y + (iy / map.height) * box.h };

  return (
    <svg
      viewBox="0 0 720 560"
      className={className}
      role="img"
      aria-label="WRAQAH aloe vera gel jar, bentonite clay pouch, pump bottle and skin cream jar on a marble podium with aloe slices and a frangipani flower, in front of a world map with a plane flying from India"
    >
      <defs>
        <linearGradient id="hs-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2C35A" />
          <stop offset="1" stopColor="#A8841A" />
        </linearGradient>
        <linearGradient id="hs-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A8841A" />
          <stop offset="0.45" stopColor="#E2C35A" />
          <stop offset="1" stopColor="#A8841A" />
        </linearGradient>
        <linearGradient id="hs-marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E4E1D8" />
          <stop offset="0.35" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F6F4EE" />
          <stop offset="1" stopColor="#D9D5CA" />
        </linearGradient>
        <linearGradient id="hs-marble-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EEEBE3" />
        </linearGradient>
        <linearGradient id="hs-jar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#DCDDD5" />
          <stop offset="0.3" stopColor="#FFFFFF" />
          <stop offset="0.75" stopColor="#F4F4EF" />
          <stop offset="1" stopColor="#CFD1C6" />
        </linearGradient>
        <linearGradient id="hs-green" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B4A26" />
          <stop offset="0.4" stopColor="#3FA535" />
          <stop offset="1" stopColor="#0B4A26" />
        </linearGradient>
        <linearGradient id="hs-bottle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B4A26" />
          <stop offset="0.35" stopColor="#1C7A43" />
          <stop offset="1" stopColor="#0B4A26" />
        </linearGradient>
        <linearGradient id="hs-pouch" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B99D6B" />
          <stop offset="0.4" stopColor="#E0CDA6" />
          <stop offset="1" stopColor="#B0935F" />
        </linearGradient>
        <radialGradient id="hs-shadow">
          <stop offset="0" stopColor="#0B4A26" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0B4A26" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hs-flower" cx="0.5" cy="0.9" r="0.9">
          <stop offset="0" stopColor="#F2C94C" />
          <stop offset="0.45" stopColor="#FFF6D6" />
          <stop offset="1" stopColor="#FFFFFF" />
        </radialGradient>
        <radialGradient id="hs-aloe-flesh">
          <stop offset="0" stopColor="#F3FBE4" />
          <stop offset="0.7" stopColor="#CDE6A5" />
          <stop offset="1" stopColor="#7BC05A" />
        </radialGradient>
        <linearGradient id="hs-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3FA535" />
          <stop offset="1" stopColor="#0F5B31" />
        </linearGradient>
      </defs>

      {/* Faded world map, plane and gold trail */}
      <image
        href="/images/world-map.svg"
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        opacity="0.16"
      />
      <circle cx={india.x} cy={india.y} r="5" fill="#C9A227" />
      <circle cx={india.x} cy={india.y} r="10" fill="none" stroke="#C9A227" strokeOpacity="0.5" />
      <path
        d={`M${india.x} ${india.y} Q ${india.x - 60} ${india.y - 150} ${india.x - 250} ${india.y - 110}`}
        fill="none"
        stroke="url(#hs-gold-h)"
        strokeWidth="2.5"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <g
        transform={`translate(${india.x - 262} ${india.y - 108}) rotate(-170) scale(1.15)`}
        fill="#0B4A26"
      >
        <path d="M0 0 L22 -3 L26 0 L22 3 Z" />
        <path d="M8 -1 L2 -14 L7 -14 L16 -1 Z M8 1 L2 14 L7 14 L16 1 Z" />
        <path d="M19 -1 L17 -6 L20 -6 L23 -1 Z M19 1 L17 6 L20 6 L23 1 Z" />
      </g>
      <text x="560" y="44" textAnchor="middle" fontSize="30" fill="#A8841A" style={italic}>
        From India to the World
      </text>

      {/* Podium shadow */}
      <ellipse cx="380" cy="540" rx="300" ry="20" fill="url(#hs-shadow)" />

      {/* Lower tier */}
      <path d="M120 450 V505 A260 34 0 0 0 640 505 V450 Z" fill="url(#hs-marble)" />
      <path
        d="M150 478 q60 10 90 -6 M420 492 q50 -6 110 6 M560 470 q30 12 60 2"
        stroke="#C9C4B6"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <ellipse cx="380" cy="450" rx="260" ry="34" fill="url(#hs-marble-top)" />
      <ellipse
        cx="380"
        cy="450"
        rx="260"
        ry="34"
        fill="none"
        stroke="url(#hs-gold-h)"
        strokeWidth="3"
      />
      <path
        d="M120 505 A260 34 0 0 0 640 505"
        fill="none"
        stroke="url(#hs-gold-h)"
        strokeWidth="3"
      />

      {/* Upper tier */}
      <path d="M210 405 V446 A170 24 0 0 0 550 446 V405 Z" fill="url(#hs-marble)" />
      <path
        d="M240 428 q40 8 70 -4 M440 432 q40 -4 80 6"
        stroke="#C9C4B6"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <ellipse cx="380" cy="405" rx="170" ry="24" fill="url(#hs-marble-top)" />
      <ellipse
        cx="380"
        cy="405"
        rx="170"
        ry="24"
        fill="none"
        stroke="url(#hs-gold-h)"
        strokeWidth="2.5"
      />

      {/* Pump bottle (back, upper tier) */}
      <g>
        <ellipse cx="300" cy="404" rx="40" ry="8" fill="#0B4A26" opacity="0.25" />
        <rect x="262" y="250" width="76" height="154" rx="16" fill="url(#hs-bottle)" />
        <rect x="285" y="226" width="30" height="26" rx="3" fill="url(#hs-gold)" />
        <rect x="294" y="206" width="12" height="22" fill="url(#hs-gold)" />
        <path d="M290 206 h44 a5 5 0 0 1 0 10 h-30 v-2 h-14 Z" fill="url(#hs-gold)" />
        <rect x="270" y="290" width="60" height="78" rx="4" fill="#F3F8E2" />
        <text
          x="300"
          y="318"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#0B4A26"
          style={serif}
        >
          WRAQAH
        </text>
        <line x1="282" y1="326" x2="318" y2="326" stroke="#C9A227" strokeWidth="1" />
        <text x="300" y="342" textAnchor="middle" fontSize="8" fill="#0F5B31">
          Neem &amp; Tulsi
        </text>
        <text x="300" y="354" textAnchor="middle" fontSize="8" fill="#0F5B31">
          Face Wash
        </text>
        <rect x="268" y="256" width="8" height="140" rx="4" fill="#FFFFFF" opacity="0.18" />
      </g>

      {/* Aloe vera gel jar (centre, upper tier) */}
      <g>
        <ellipse cx="410" cy="406" rx="70" ry="11" fill="#0B4A26" opacity="0.22" />
        <path d="M345 330 V392 A65 13 0 0 0 475 392 V330 Z" fill="url(#hs-jar)" />
        <ellipse cx="410" cy="330" rx="65" ry="13" fill="#EDEEE7" />
        <path d="M342 300 V330 A68 13 0 0 0 478 330 V300 Z" fill="url(#hs-green)" />
        <ellipse cx="410" cy="300" rx="68" ry="13" fill="#3FA535" />
        <ellipse cx="410" cy="300" rx="68" ry="13" fill="none" stroke="#C9A227" strokeWidth="1.5" />
        <text
          x="410"
          y="358"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#0B4A26"
          style={serif}
        >
          WRAQAH
        </text>
        <line x1="372" y1="366" x2="448" y2="366" stroke="#C9A227" strokeWidth="1.2" />
        <text x="410" y="380" textAnchor="middle" fontSize="9.5" fill="#0F5B31" letterSpacing="1">
          ALOE VERA GEL
        </text>
      </g>

      {/* Bentonite clay pouch (left, lower tier) */}
      <g>
        <ellipse cx="200" cy="455" rx="55" ry="9" fill="#0B4A26" opacity="0.22" />
        <path d="M152 320 h96 l-4 128 q-44 10 -88 0 Z" fill="url(#hs-pouch)" />
        <rect x="152" y="320" width="96" height="12" fill="#A88B58" />
        <line
          x1="152"
          y1="338"
          x2="248"
          y2="338"
          stroke="#9C7F4D"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <rect x="166" y="356" width="68" height="70" rx="4" fill="#FBF8F0" />
        <text
          x="200"
          y="378"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#0B4A26"
          style={serif}
        >
          WRAQAH
        </text>
        <line x1="178" y1="385" x2="222" y2="385" stroke="#C9A227" strokeWidth="1" />
        <text x="200" y="400" textAnchor="middle" fontSize="8" fill="#5C6B60">
          BENTONITE
        </text>
        <text x="200" y="412" textAnchor="middle" fontSize="8" fill="#5C6B60">
          CLAY
        </text>
      </g>

      {/* Skin cream jar (right, lower tier) */}
      <g>
        <ellipse cx="560" cy="463" rx="50" ry="8" fill="#0B4A26" opacity="0.22" />
        <path d="M516 420 V455 A44 9 0 0 0 604 455 V420 Z" fill="url(#hs-jar)" />
        <path d="M513 400 V420 A47 9 0 0 0 607 420 V400 Z" fill="url(#hs-gold)" />
        <ellipse cx="560" cy="400" rx="47" ry="9" fill="#E2C35A" />
        <text
          x="560"
          y="440"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#0B4A26"
          style={serif}
        >
          WRAQAH
        </text>
        <text x="560" y="452" textAnchor="middle" fontSize="7" fill="#5C6B60" letterSpacing="0.8">
          SKIN CREAM
        </text>
      </g>

      {/* Aloe leaf lying across the front */}
      <path
        d="M130 498 C 210 470, 330 468, 420 486 C 330 482, 220 488, 130 498 Z"
        fill="url(#hs-leaf)"
      />
      <path
        d="M180 486 l-4 -5 M230 480 l-4 -5 M280 477 l-4 -5 M330 477 l-4 -5 M380 480 l-4 -5"
        stroke="#CDE6A5"
        strokeWidth="1.5"
      />

      {/* Aloe slices */}
      <g>
        <ellipse cx="455" cy="487" rx="26" ry="10" fill="#3FA535" />
        <ellipse cx="455" cy="485" rx="22" ry="8" fill="url(#hs-aloe-flesh)" />
        <ellipse cx="500" cy="494" rx="22" ry="9" fill="#3FA535" />
        <ellipse cx="500" cy="492" rx="18" ry="7" fill="url(#hs-aloe-flesh)" />
      </g>

      {/* Frangipani */}
      <g transform="translate(612 470)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg}) scale(1 0.62)`}
            d="M0 0 C 8 -10, 30 -26, 36 -12 C 40 -2, 20 4, 0 0 Z"
            fill="url(#hs-flower)"
            stroke="#EADFB8"
            strokeWidth="0.6"
          />
        ))}
        <circle r="4" fill="#E2B93B" />
      </g>
    </svg>
  );
}

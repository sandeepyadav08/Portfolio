import { useState } from "react";
import { Sky } from "./styles";

const FUR = "#B07A48";
const FUR_DARK = "#8A5A32";
const CREAM = "#F3DFC1";
const RED = "#D92B3A";
const RED_DARK = "#A81C2B";
const GOLD = "#F2B63C";
const WHITE = "#FFFFFF";
const EDGE = "#D5DCE6";
const INK = "#3A2618";

// Drawn facing right, in a box about 110 wide and 100 high
function Reindeer({ x, y, leader }: { x: number; y: number; leader?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke={FUR_DARK} strokeWidth="5.5">
        <path className="leg back" d="M30 66 L19 78 L8 80" />
        <path className="leg front" d="M68 68 L82 76 L92 72" />
      </g>
      <path d="M21 56 q-8 -7 -6 -12 q8 2 11 9z" fill={CREAM} />
      <path d="M20 60 C20 48 34 47 48 49 C60 50 66 46 71 36 L78 25 L90 33 C86 46 84 58 76 67 C66 76 28 78 20 60z" fill={FUR} />
      <path d="M34 72 C46 76 62 75 72 69 C62 68 46 68 34 72z" fill={CREAM} />
      <g stroke={FUR} strokeWidth="5.5">
        <path className="leg front" d="M34 68 L26 82 L15 87" />
        <path className="leg back" d="M72 66 L84 82 L95 82" />
      </g>
      <g stroke={GOLD} strokeWidth="3">
        <path d="M80 22 C78 12 70 10 67 0 M76.5 12 L66 13 M71 7 L75 -2" />
        <path d="M85 21 C86 11 81 6 82 -4 M85 11 L93 4" />
      </g>
      <path d="M78 25 q-10 -5 -13 0 q5 6 14 5z" fill={FUR_DARK} />
      <path d="M76 27 C78 18 90 17 96 23 C102 26 108 28 107 33 C106 38 97 38 91 38 C82 39 75 34 76 27z" fill={FUR} />
      <circle cx="90" cy="27" r="1.9" fill={INK} />
      {leader && <circle className="glow" cx="107" cy="31" r="9" fill="#FF3B3B" />}
      <circle cx="107" cy="31" r={leader ? 4.6 : 3.2} fill={leader ? "#FF3B3B" : INK} />
      <path d="M70 41 L84 50" stroke={RED} strokeWidth="5" />
      <circle cx="82" cy="54" r="3.4" fill={GOLD} />
      <path d="M50 49.5 C53 58 53 66 50 74" stroke={RED} strokeWidth="4" />
    </g>
  );
}

function Sleigh() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Sack of presents */}
      <rect x="18" y="42" width="20" height="24" rx="2" fill="#23CE6B" transform="rotate(-14 28 54)" />
      <path d="M25 44 L31 66" stroke={WHITE} strokeWidth="3.5" />
      <rect x="40" y="34" width="18" height="22" rx="2" fill="#4B8FE2" transform="rotate(8 49 45)" />
      <path d="M50 34 L47 56" stroke={GOLD} strokeWidth="3.5" />
      <path d="M14 92 C6 66 22 56 40 55 C60 54 72 66 70 92z" fill="#9A6A3C" />
      <path d="M30 58 C26 68 24 78 26 90 M52 58 C56 68 57 78 55 90" fill="none" stroke="#7D532C" strokeWidth="2.5" />

      {/* Santa */}
      <g className="wave">
        <path d="M84 62 L70 40" stroke={RED_DARK} strokeWidth="13" />
        <path d="M72 43 L69 38" stroke={WHITE} strokeWidth="14" />
        <circle cx="66" cy="31" r="6.5" fill="#2F7D4F" />
      </g>
      <path d="M74 98 C68 70 80 52 98 52 C116 52 126 70 122 98z" fill={RED} />
      <path d="M74 84 L123 84" stroke={INK} strokeWidth="7" strokeLinecap="butt" />
      <rect x="96" y="79" width="12" height="10" rx="2" fill="none" stroke={GOLD} strokeWidth="3" />
      <circle cx="101" cy="38" r="15" fill="#F6C6A4" />
      <path d="M85 38 C82 58 94 70 106 68 C118 66 121 52 117 42 C112 48 106 46 103 44 C97 47 90 45 85 38z" fill={WHITE} stroke={EDGE} strokeWidth="1" />
      <path d="M102 45 q6 -4 13 0 q-6 5 -13 0z" fill={EDGE} />
      <circle cx="116" cy="39" r="3.6" fill="#EE9C86" />
      <circle cx="108" cy="35" r="1.8" fill={INK} />
      <path d="M85 29 C86 12 100 6 110 13 C116 18 117 24 117 28z" fill={RED} />
      <path d="M96 9 C82 6 74 14 72 25 L80 27 C82 21 88 18 94 18z" fill={RED_DARK} />
      <circle cx="75" cy="28" r="6" fill={WHITE} stroke={EDGE} strokeWidth="1" />
      <path d="M86 29 L117 28" stroke={WHITE} strokeWidth="8.5" />

      {/* Sleigh */}
      <path d="M4 70 C-4 62 0 52 8 54 C16 57 12 72 22 78 C46 86 96 88 118 80 C134 74 136 56 150 52 C162 49 168 60 160 66 C152 70 154 84 144 98 C136 110 120 112 100 112 L40 112 C16 112 8 92 4 70z" fill={RED_DARK} />
      <path d="M22 88 C50 97 100 98 136 88" fill="none" stroke={GOLD} strokeWidth="3.5" />
      <path d="M44 112 L40 126 M112 112 L118 126" stroke={GOLD} strokeWidth="5" />
      <path d="M8 126 L146 126 C164 126 174 116 170 104 C167 97 158 100 160 107" fill="none" stroke={GOLD} strokeWidth="5" />

      <path d="M106 64 L130 70" stroke={RED} strokeWidth="13" />
      <path d="M126 69 L131 70.5" stroke={WHITE} strokeWidth="14" />
      <circle cx="137" cy="71" r="6.5" fill="#2F7D4F" />
    </g>
  );
}

// Santa crosses the sky once, when the page opens while it snows. Only decoration: clicks go through.
export function Santa() {
  const [gone, setGone] = useState(false);
  if (gone) return null;

  return (
    <Sky className="santa" aria-hidden="true">
      <div className="flight" onAnimationEnd={() => setGone(true)}>
        <svg viewBox="-64 -8 590 146">
          <g fill={GOLD}>
            <circle className="spark" cx="-12" cy="96" r="3" />
            <circle className="spark late" cx="-26" cy="112" r="2.2" />
            <circle className="spark" cx="-40" cy="92" r="2" />
            <circle className="spark late" cx="-54" cy="106" r="1.6" />
          </g>
          <path d="M137 71 C190 82 240 72 268 62 L378 54 L488 46" fill="none" stroke={GOLD} strokeWidth="2" />
          <Sleigh />
          <Reindeer x={190} y={16} />
          <Reindeer x={300} y={8} />
          <Reindeer x={410} y={0} leader />
        </svg>
      </div>
    </Sky>
  );
}

/* eslint-disable jsx-a11y/prefer-tag-over-role -- Inline SVG needs an image role to expose its accessible description. */
import { pieces, type Placement } from './construction';

export default function BrickScene({
  state,
  label,
  ghost,
  highlight,
  highlightGap = 0,
  numbers,
}: {
  state: Placement[];
  label: string;
  ghost?: Placement;
  highlight?: number;
  highlightGap?: number;
  numbers?: Record<number, number>;
}) {
  const render = (p: Placement, preview = false) => {
    const piece = pieces[p.id];
    const x = 40 + p.x * 42;
    const y = 310 - (p.y + 1) * 42;
    return (
      <g
        key={`${preview ? 'ghost' : 'brick'}-${p.id}`}
        opacity={preview ? 0.35 : 1}
      >
        {highlight === p.id && highlightGap > 0 && (
          <rect
            x={x - highlightGap}
            y={y - 6 - highlightGap}
            width={piece.width * 42 + highlightGap * 2}
            height={47 + highlightGap * 2}
            rx="6"
            fill="none"
            stroke="#133a32"
            strokeWidth="3"
          />
        )}
        <rect
          x={x + 1}
          y={y}
          width={piece.width * 42 - 2}
          height={41}
          rx="3"
          fill={piece.colour}
          stroke={
            (highlight === p.id && !highlightGap) || preview
              ? '#133a32'
              : '#fff'
          }
          strokeWidth={(highlight === p.id && !highlightGap) || preview ? 3 : 1}
          strokeDasharray={preview ? '5 4' : undefined}
        />
        {Array.from({ length: piece.width }, (_, i) => (
          <rect
            key={i}
            x={x + i * 42 + 11}
            y={y - 6}
            width="20"
            height="6"
            rx="2"
            fill={piece.colour}
            stroke="#133a32"
            strokeWidth=".6"
          />
        ))}
        <text
          x={x + piece.width * 21}
          y={y + 27}
          fill="#fff"
          textAnchor="middle"
          fontFamily="Arial,sans-serif"
          fontSize="16"
          fontWeight="bold"
          stroke="#133a32"
          strokeWidth=".8"
          paintOrder="stroke"
        >
          {numbers?.[p.id] ?? p.id + 1}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 416 346" role="img" aria-label={label}>
      <rect width="416" height="346" rx="8" fill="#e7eee4" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M ${40 + i * 42} 42 V 310`}
          stroke="#cad8cd"
          strokeDasharray="2 6"
        />
      ))}
      <path d="M24 312 H392" stroke="#133a32" strokeWidth="2" />
      {[...state].sort((a, b) => a.y - b.y).map((p) => render(p))}
      {ghost && render(ghost, true)}
      {Array.from({ length: 8 }, (_, i) => (
        <text
          key={i}
          x={61 + i * 42}
          y="333"
          textAnchor="middle"
          fontSize="12"
          fill="#496250"
        >
          {i + 1}
        </text>
      ))}
    </svg>
  );
}

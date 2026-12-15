// components/Wheel.tsx

import {
  getSegmentTextColor,
  WHEEL_COLORS,
} from '../constants/wheelColors';

type WheelProps = {
  books: string[];
  rotation: number;
};

export function Wheel({
  books,
  rotation,
}: WheelProps) {
  const radius = 180;
  const center = 200;
  const labelRadius = 120;

  if (books.length === 0) {
    return null;
  }

  const fontSize =
    books.length > 16 ? 9.5 : books.length > 10 ? 10.5 : 12;
  const maxChars =
    books.length > 16 ? 14 : books.length > 10 ? 18 : 24;

  const formatLabel = (title: string) =>
    title.length > maxChars
      ? `${title.slice(0, maxChars).trimEnd()}…`
      : title;

  return (
    <svg
      viewBox="0 0 400 400"
      className="page-wheel__svg"
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
      role="img"
      aria-label="Roue de sélection des livres"
    >
      {books.length === 1 ? (
        <g>
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill={WHEEL_COLORS[0]}
            stroke="white"
            strokeWidth="2"
          />
          <text
            x={center}
            y={center - labelRadius * 0.55}
            fill={getSegmentTextColor(WHEEL_COLORS[0])}
            fontSize={fontSize}
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {formatLabel(books[0])}
          </text>
        </g>
      ) : (
        books.map((book, index) => {
          const anglePerSegment = 360 / books.length;
          const start = anglePerSegment * index;
          const end = start + anglePerSegment;

          const startRad = ((start - 90) * Math.PI) / 180;
          const endRad = ((end - 90) * Math.PI) / 180;

          const x1 = center + radius * Math.cos(startRad);
          const y1 = center + radius * Math.sin(startRad);
          const x2 = center + radius * Math.cos(endRad);
          const y2 = center + radius * Math.sin(endRad);

          const largeArc = anglePerSegment > 180 ? 1 : 0;

          const path = `
            M ${center} ${center}
            L ${x1} ${y1}
            A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
            Z
          `;

          const middle = start + anglePerSegment / 2;
          const middleRad = ((middle - 90) * Math.PI) / 180;

          const textX = center + Math.cos(middleRad) * labelRadius;
          const textY = center + Math.sin(middleRad) * labelRadius;

          const fillColor =
            WHEEL_COLORS[index % WHEEL_COLORS.length];
          const textColor = getSegmentTextColor(fillColor);

          return (
            <g key={`${book}-${index}`}>
              <path
                d={path}
                fill={fillColor}
                stroke="white"
                strokeWidth="2"
              />

              <text
                x={textX}
                y={textY}
                fill={textColor}
                fontSize={fontSize}
                fontWeight="700"
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${middle} ${textX} ${textY})`}
              >
                {formatLabel(book)}
              </text>
            </g>
          );
        })
      )}

      <circle
        cx={center}
        cy={center}
        r="32"
        fill="white"
        stroke="#8E6C88"
        strokeWidth="4"
      />
    </svg>
  );
}

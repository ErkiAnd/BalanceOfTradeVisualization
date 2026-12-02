import React from 'react';

type InfoBoxProps = {
  title: string;
  rows: Array<{ label: string; value: number; unit: string }>;
  offset: { x: number; y: number };
};

const PAD = 18;
const TITLE_SIZE = 28;
const ROW_SIZE = 20;
const ROW_GAP = 32;
// Rough average glyph width as a fraction of font size.
const CHAR_WIDTH = 0.56;
const GAP = 24; // gap between label and value

const format = (value: number) => value.toLocaleString('en-US');

const InfoBox = (props: InfoBoxProps) => {
  const { title, rows, offset } = props;
  const lines = rows.map((r) => ({
    label: `${r.label.charAt(0).toUpperCase()}${r.label.slice(1)}`,
    value: `${format(r.value)} ${r.unit}`,
  }));

  const titleWidth = title.length * TITLE_SIZE * CHAR_WIDTH;
  const rowsWidth = Math.max(
    0,
    ...lines.map(
      (l) => (l.label.length + l.value.length) * ROW_SIZE * CHAR_WIDTH + GAP
    )
  );
  const width = Math.ceil(Math.max(titleWidth, rowsWidth, 240) + PAD * 2);
  const height = PAD * 2 + TITLE_SIZE + 10 + lines.length * ROW_GAP;

  let { x, y } = offset;
  x = x > 1000 ? x - width - 50 : x + 50;
  y = y < 500 ? y - height - 5 : y - 5;

  return (
    <g id='countryInfo' pointerEvents='none' stroke='none'>
      <rect
        x={x + 3}
        y={y + 5}
        width={width}
        height={height}
        rx='12'
        fill='#1c2333'
        opacity='.12'
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx='12'
        fill='white'
        stroke='#e3e7ef'
        strokeWidth='2'
      />
      <text
        x={x + PAD}
        y={y + PAD}
        fontSize={TITLE_SIZE}
        fontWeight='700'
        fill='#1c2333'
        dominantBaseline='text-before-edge'
      >
        {title}
      </text>
      {lines.map((l, i) => {
        const ly = y + PAD + TITLE_SIZE + 10 + i * ROW_GAP;
        return (
          <g key={l.label}>
            <text
              x={x + PAD}
              y={ly}
              fontSize={ROW_SIZE}
              fill='#6b7489'
              dominantBaseline='text-before-edge'
            >
              {l.label}
            </text>
            <text
              x={x + width - PAD}
              y={ly}
              fontSize={ROW_SIZE}
              fontWeight='600'
              fill='#1c2333'
              textAnchor='end'
              dominantBaseline='text-before-edge'
            >
              {l.value}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export default InfoBox;

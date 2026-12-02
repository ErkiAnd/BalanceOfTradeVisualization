/* eslint-disable react/no-unused-prop-types */
import React, { useState } from 'react';
import { Record, Year } from '../types';
import { FitToChart, Scale } from '../Scaling';
import comparePeriods from '../comparePeriods';
import { formatNumber, PLOT_HEIGHT, PLOT_WIDTH } from './chartLayout';

type DotsProps = {
  xInterval: number;
  data: Array<Record>;
  category: string;
  scale: Scale;
  color: string;
  year: Year;
  setYear: React.Dispatch<React.SetStateAction<Year>>;
};

type TooltipProps = {
  record: Record;
  category: string;
  color: string;
  cx: number;
  cy: number;
};

const Tooltip = (props: TooltipProps) => {
  const { record, category, color, cx, cy } = props;
  const [width, height, gap] = [200, 40, 12];
  const x = Math.min(Math.max(cx - width / 2, -75), PLOT_WIDTH + 25 - width);
  const y = cy > PLOT_HEIGHT / 2 ? cy - height - gap : cy + gap;
  return (
    <g pointerEvents='none' stroke='none'>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx='6'
        fill='white'
        stroke='#e3e7ef'
      />
      <circle cx={x + 12} cy={y + 13} r='4' fill={color} />
      <text
        x={x + 22}
        y={y + 13}
        fontWeight='bold'
        fontSize='11'
        fill='#1c2333'
        dominantBaseline='middle'
      >
        {`${category} ${record.Year ?? ''}`}
      </text>
      <text
        x={x + 12}
        y={y + 29}
        fontSize='11'
        fill='#6b7489'
        dominantBaseline='middle'
      >
        {`${formatNumber(record.Value)} ${record.Unit}`}
      </text>
    </g>
  );
};

const Dots = (props: DotsProps) => {
  const { xInterval, data, scale, color, category, year, setYear } = props;
  const [hovered, setHovered] = useState<number>(-1);
  if (data.length === 0) return null;
  const sorted = [...data].sort(comparePeriods);
  const point = (idx: number) => ({
    cx: idx * xInterval,
    cy: FitToChart(sorted[idx].Value, PLOT_HEIGHT, scale),
  });

  return (
    <>
      {sorted.map((record, idx) => {
        const { cx, cy } = point(idx);
        const selected = record.Year === year;
        return (
          <circle
            key={`dot${record.Year}`}
            className='Dot'
            cx={cx}
            cy={cy}
            r={selected || hovered === idx ? 6 : 4.5}
            fill={color}
            stroke='white'
            strokeWidth={selected ? 3 : 2}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(-1)}
            onClick={() => setYear(record.Year ? record.Year : year)}
          />
        );
      })}
      {hovered >= 0 && hovered < sorted.length ? (
        <Tooltip
          record={sorted[hovered]}
          category={category}
          color={color}
          {...point(hovered)}
        />
      ) : null}
    </>
  );
};

export default Dots;

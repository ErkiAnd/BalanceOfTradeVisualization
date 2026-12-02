/* eslint-disable react/no-unused-prop-types */
import React, { useEffect, useState } from 'react';
import { Record, Year } from '../types';
import { FitToChart, Scale } from '../Scaling';
import comparePeriods from '../comparePeriods';
import { PLOT_HEIGHT } from './chartLayout';
import { TooltipData } from './Tooltip';

type DotsProps = {
  xInterval: number;
  data: Array<Record>;
  category: string;
  scale: Scale;
  color: string;
  year: Year;
  setYear: React.Dispatch<React.SetStateAction<Year>>;
  onHover: (tooltip: TooltipData | null) => void;
};

const Dots = (props: DotsProps) => {
  const {
    xInterval,
    data,
    scale,
    color,
    category,
    year,
    setYear,
    onHover,
  } = props;
  const [hovered, setHovered] = useState<number>(-1);
  // Hide the tooltip if the dots disappear (toggled off, data reloaded).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => onHover(null), []);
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
            onMouseEnter={() => {
              setHovered(idx);
              onHover({ record, category, color, cx, cy });
            }}
            onMouseLeave={() => {
              setHovered(-1);
              onHover(null);
            }}
            onClick={() => setYear(record.Year ? record.Year : year)}
          />
        );
      })}
    </>
  );
};

export default Dots;

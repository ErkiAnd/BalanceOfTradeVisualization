import React from 'react';
import { Record } from '../types';
import { formatNumber, PLOT_HEIGHT, PLOT_WIDTH } from './chartLayout';

export type TooltipData = {
  record: Record;
  category: string;
  color: string;
  cx: number;
  cy: number;
};

const Tooltip = (props: TooltipData) => {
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

export default Tooltip;

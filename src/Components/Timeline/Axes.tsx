import React from 'react';
import { FitToChart, Scale } from '../Scaling';
import { Record } from '../types';
import { formatNumber, PLOT_HEIGHT, PLOT_WIDTH } from './chartLayout';

type AxesProps = {
  scale: Scale;
  data: Array<Record>;
  xInterval: number;
};

const MAX_X_LABELS = 12;

const Axes = (props: AxesProps) => {
  const { scale, data, xInterval } = props;
  const years = data
    .map((r) => r.Year)
    .filter((y): y is NonNullable<typeof y> => y !== undefined)
    .sort((a, b) => a - b);
  const step = Math.max(1, Math.ceil(years.length / MAX_X_LABELS));
  const crossesZero = scale.min < 0 && scale.max > 0;

  return (
    <g stroke='none' fontSize='10' fill='#6b7489'>
      {scale.ticks.map((value) => {
        const y = FitToChart(value, PLOT_HEIGHT, scale);
        return (
          <g key={`tick${value}`}>
            <line
              x1='-8'
              x2={PLOT_WIDTH + 10}
              y1={y}
              y2={y}
              stroke='#e3e7ef'
              strokeWidth='1'
              vectorEffect='non-scaling-stroke'
            />
            <text x='-14' y={y} textAnchor='end' dominantBaseline='middle'>
              {formatNumber(value)}
            </text>
          </g>
        );
      })}
      {crossesZero ? (
        <line
          x1='-8'
          x2={PLOT_WIDTH + 10}
          y1={FitToChart(0, PLOT_HEIGHT, scale)}
          y2={FitToChart(0, PLOT_HEIGHT, scale)}
          stroke='#6b7489'
          strokeDasharray='4 3'
          vectorEffect='non-scaling-stroke'
        />
      ) : null}
      {years.map((year, idx) =>
        idx % step === 0 ? (
          <text
            key={`year${year}`}
            x={idx * xInterval}
            y={PLOT_HEIGHT + 24}
            textAnchor='middle'
          >
            {year}
          </text>
        ) : null
      )}
    </g>
  );
};

export default Axes;

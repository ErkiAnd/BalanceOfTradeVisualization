// Plot area is x: 0..PLOT_WIDTH and y: 0..PLOT_HEIGHT (0 is the top).
export const PLOT_WIDTH = 1000;
export const PLOT_HEIGHT = 100;
export const VIEW_BOX = '-85 -25 1115 155';

export const getXInterval = (nPoints: number): number =>
  nPoints > 1 ? PLOT_WIDTH / (nPoints - 1) : 0;

export const formatNumber = (value: number): string =>
  value.toLocaleString('en-US');

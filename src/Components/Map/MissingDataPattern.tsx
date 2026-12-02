import React from 'react';

export const MISSING_DATA_FILL = 'url(#missing-data)';

// Diagonal hatch used for countries without data, so they are not mistaken
// for countries with a value near zero.
const MissingDataPattern = () => (
  <pattern
    id='missing-data'
    width='10'
    height='10'
    patternUnits='userSpaceOnUse'
    patternTransform='rotate(45)'
  >
    <rect width='10' height='10' fill='white' stroke='none' />
    <line x1='0' y1='0' x2='0' y2='10' stroke='#aab2c5' strokeWidth='3' />
  </pattern>
);

export default MissingDataPattern;

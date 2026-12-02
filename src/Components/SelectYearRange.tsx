import React from 'react';
import { Year } from './types';
import { YEARS, YearRange } from './years';

type SelectYearRangeProps = {
  range: YearRange;
  setRange: React.Dispatch<React.SetStateAction<YearRange>>;
};

const SelectYearRange = (props: SelectYearRangeProps) => {
  const { range, setRange } = props;
  const { from, to } = range;
  const options = (years: Array<Year>) =>
    years.map((y) => (
      <option key={y} value={y}>
        {y}
      </option>
    ));

  return (
    <div className='Selectors'>
      <span>From</span>
      <div>
        <select
          aria-label='First year'
          value={from}
          onChange={(e) =>
            setRange({ from: Number(e.target.value) as Year, to })
          }
        >
          {options(YEARS.filter((y) => y < to))}
        </select>
      </div>
      <span>to</span>
      <div>
        <select
          aria-label='Last year'
          value={to}
          onChange={(e) =>
            setRange({ from, to: Number(e.target.value) as Year })
          }
        >
          {options(YEARS.filter((y) => y > from))}
        </select>
      </div>
    </div>
  );
};

export default SelectYearRange;

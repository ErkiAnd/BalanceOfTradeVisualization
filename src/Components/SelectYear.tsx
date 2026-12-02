import React from 'react';
import { Year } from './types';
import { YEARS } from './years';

type SelectYearProps = {
  year: Year;
  setYear: React.Dispatch<React.SetStateAction<Year>>;
};

const SelectYear = (props: SelectYearProps) => {
  const { year, setYear } = props;
  return (
    <div>
      <select
        aria-label='Year'
        value={year}
        onChange={(e) => setYear(Number(e.target.value) as Year)}
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectYear;

/* eslint-disable react/no-unused-prop-types */
import React, { useEffect, useRef, useState } from 'react';
import Timeline from './Timeline';
import Map from './Map';
import SelectProduct from './SelectProduct';
import { categoryT, CountryCodeKey, Year } from './types';
import { productName } from './WTOAPI/wtoAPI';
import CountryFlag from './CountryFlag';
import CountryCodes from './CountryCodes';
import TimelineBalance from './Timeline/TimelineBalance';
import MapSingleValue from './Map/MapSingleValue';
import SelectCategory from './SelectCategory';
import SelectYearRange from './SelectYearRange';
import SelectYear from './SelectYear';
import { FIRST_YEAR, LAST_YEAR, YearRange } from './years';

function App() {
  const [product, setProduct] = useState<string>('TO');
  const [year, setYear] = useState<Year>(2025);
  const [range, setRange] = useState<YearRange>({
    from: FIRST_YEAR,
    to: LAST_YEAR,
  });
  const [country, setCountry] = useState<CountryCodeKey>('208');
  const [category, setCategory] = useState<categoryT>('import');

  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (endRef !== null && endRef.current !== null)
      endRef.current.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(scrollToBottom, [country]);
  const scrollToTop = () => {
    if (startRef !== null && startRef.current !== null)
      startRef.current.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(scrollToTop, [year]);

  let map;
  switch (category) {
    case 'import': {
      map = (
        <MapSingleValue
          category='import'
          product={product}
          year={year}
          setCountry={setCountry}
        />
      );
      break;
    }
    case 'export': {
      map = (
        <MapSingleValue
          category='export'
          product={product}
          year={year}
          setCountry={setCountry}
        />
      );
      break;
    }
    default: {
      map = <Map product={product} year={year} setCountry={setCountry} />;
    }
  }

  return (
    <div className='App'>
      <header>
        <h1 className='Title'>Balance of Trade</h1>
        <p className='Subtitle'>
          Merchandise trade by country, 1995–2025. Source: WTO.
        </p>
      </header>
      <div className='Selectors' ref={startRef}>
        <span> Showing </span>
        <SelectCategory category={category} setCategory={setCategory} />
        <span> values for </span>
        <SelectProduct product={product} setProduct={setProduct} />
        <span> in </span>
        <SelectYear year={year} setYear={setYear} />
      </div>
      {map}
      <div className='Header' ref={endRef}>
        <span>
          {`Timeline for ${productName[
            product as keyof typeof productName
          ].toLowerCase()} in
           ${CountryCodes.Country[country]} `}
        </span>
        <CountryFlag country={country} width={32} />
      </div>
      <SelectYearRange range={range} setRange={setRange} />
      <Timeline
        country={country}
        product={product}
        year={year}
        setYear={setYear}
        range={range}
      />
      <TimelineBalance
        country={country}
        product={product}
        year={year}
        setYear={setYear}
        range={range}
      />
      <p className='Hint'>
        Click a dot to display the countries&apos; individual balance of trade
        at the given year on the map.
      </p>
    </div>
  );
}

export default App;

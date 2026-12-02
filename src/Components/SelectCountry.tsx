import React from 'react';
import CountryCodes from './CountryCodes';
import { CountryKeys } from './Map/Countries';
import { CountryCodeKey } from './types';

type SelectCountryProps = {
  country: CountryCodeKey;
  setCountry: React.Dispatch<React.SetStateAction<CountryCodeKey>>;
};

const countries = [...CountryKeys].sort((a, b) =>
  CountryCodes.Country[a].localeCompare(CountryCodes.Country[b])
);

const SelectCountry = (props: SelectCountryProps) => {
  const { country, setCountry } = props;
  return (
    <div>
      <select
        aria-label='Country'
        value={country}
        onChange={(e) => setCountry(e.target.value as CountryCodeKey)}
      >
        {countries.map((key) => (
          <option key={key} value={key}>
            {CountryCodes.Country[key]}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectCountry;

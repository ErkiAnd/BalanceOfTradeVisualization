import  React, {useState, useEffect} from 'react';
import {Record, CountryCodeKey, Year } from '../types';

export const getUrl = (query:Query):string => {
  let url = "https://api.wto.org/timeseries/v1/data?";
  Object.keys(query).forEach((key: string) => {url += `${key}=${query[key as keyof Query]}&`} )
  return  url
}

const appendSubscriptionKey = (url:string) => {
  const apiKey = process.env.REACT_APP_API_KEY || "None";
  return `${url}subscription-key=${apiKey}`;
}

type FetchDataResult = {
    data:Array<Record>
    isLoading:boolean
    isError:string
    setParams:React.Dispatch<React.SetStateAction<Query|undefined>>
}

const FetchDataHook = ():FetchDataResult => {
  const [data, setData] = useState<Array<Record>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<string>('');
  const [params, setParams] = useState<Query|undefined>();

  useEffect( () => {
    if (!params) return;
    let cancelled = false; // ignore responses to outdated queries
    setIsError('');
    setIsLoading(true);
    fetch(appendSubscriptionKey(getUrl(params)))
      .then(response => response.json())
      .then(result => {
        if (cancelled) return;
        setData(() => (result.Dataset ? [...result.Dataset] : []));
        setIsLoading(false);
      })
      .catch(error => {
        if (cancelled) return;
        setIsError(String(error));
        setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, [params]);
    return {data, isLoading, isError, setParams};
};

type Query = {
  i?:string // indicator
  r?:CountryCodeKey | Array<CountryCodeKey> // reporting econom(y/ies)
  p?:CountryCodeKey // partner econom(y/ies)
  ps?: "all" | Year | string // single year, range ("1995-2025"), or comma-separated list
  spc?:string
  fmt?:string // This defaults to JSON so there's no need to change that ;-)
  mode?:string // Consider trying 'codes' TODO
  dec?:number // number of decimals used.
  name?:string
  t?:string 
  pc?:string // product or classification
  tp?:string
  frq?:string
  lang?:string // default language is english
  head?: "H" | "M" // Human readable or machine readable header 
}

export default FetchDataHook;
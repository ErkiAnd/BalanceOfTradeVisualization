/* eslint-disable react/no-unused-prop-types */
import React, { useEffect, useState } from 'react';
import { FetchDataHook } from '../WTOAPI';
import Loading from '../Loading';
import { getCoveringScale } from '../Scaling';
import { YearRange } from '../years';
import { CountryCodeKey, Record, Year } from '../types';
import mergeRecords from '../mergeRecords';
import Line from './Line';
import Axes from './Axes';
import { getXInterval, VIEW_BOX } from './chartLayout';
import Dots from './Dots';
import Tooltip, { TooltipData } from './Tooltip';
import HeaderBtn from './HeaderBtn';
import colorScale from '../colorScale';

type TimelineProps = {
  country: CountryCodeKey;
  product: string;
  year: Year;
  setYear: React.Dispatch<React.SetStateAction<Year>>;
  range: YearRange;
};

// chartHeight refers to height of the part of the chart were the actual lines are displayed = 100
const Timeline = (props: TimelineProps) => {
  const { country, product, setYear, year, range } = { ...props };
  const [showExport, setShowExport] = useState<boolean>(true);
  const [showImport, setShowImport] = useState<boolean>(true);
  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const {
    data: exportData,
    isLoading: exportIsLoading,
    isError: exportIsError,
    setParams: exportSetParams,
  } = FetchDataHook();
  const {
    data: importData,
    isLoading: importIsLoading,
    isError: importIsError,
    setParams: importSetParams,
  } = FetchDataHook();
  useEffect(() => {
    exportSetParams({
      i: 'ITS_MTV_AX',
      r: country,
      p: '000',
      pc: product,
      ps: `${range.from}-${range.to}`,
    });
  }, [country, product, range, exportSetParams]);
  useEffect(() => {
    importSetParams({
      i: 'ITS_MTV_AM',
      r: country,
      p: '000',
      pc: product,
      ps: `${range.from}-${range.to}`,
    });
  }, [country, product, range, importSetParams]);

  if (exportIsLoading || importIsLoading) return <Loading />;
  if (
    exportIsError ||
    importIsError ||
    exportData.length === 0 ||
    importData.length === 0
  )
    return (
      <div className='Timeline NoData'>
        No trade data available for this selection.
      </div>
    );
  const xOffset = -75;
  const yOffset = -25;
  const unit = exportData[0].Unit;
  const balanceData: Array<Record> = [];
  mergeRecords(exportData, importData).forEach((record) => {
    if (record.Year !== undefined)
      balanceData.push({
        ...record,
        Year: record.Year,
        Value: record.exportValue - record.importValue,
      });
  });
  const values = [exportData, importData, balanceData].flatMap((records) =>
    records.map((record) => record.Value)
  );
  const scale = getCoveringScale(values);
  const xInterval = getXInterval(exportData.length);
  const exportColor = colorScale.colors(2)[1];
  const importColor = colorScale.colors(2)[0];
  const balanceColor = '#1c2333';
  return (
    <div className='Timeline'>
      <svg
        viewBox={VIEW_BOX}
        width='100%'
      >
        <text
          strokeWidth='0'
          fontSize='10'
          fontWeight='bold'
          textAnchor='start'
          dominantBaseline='text-before-edge'
          x={xOffset + 10}
          y={yOffset}
        >
          {unit}
        </text>
        <Axes scale={scale} data={exportData} xInterval={xInterval} />
        {showExport ? (
          <>
            <Line
              xInterval={xInterval}
              scale={scale}
              color={exportColor}
              data={exportData}
            />
            <Dots
              xInterval={xInterval}
              category='Export'
              scale={scale}
              color={exportColor}
              data={exportData}
              year={year}
              setYear={setYear}
              onHover={setTooltip}
            />
          </>
        ) : null}
        {showImport ? (
          <>
            <Line
              xInterval={xInterval}
              scale={scale}
              color={importColor}
              data={importData}
            />
            <Dots
              xInterval={xInterval}
              category='Import'
              scale={scale}
              color={importColor}
              data={importData}
              year={year}
              setYear={setYear}
              onHover={setTooltip}
            />
          </>
        ) : null}
        {showBalance ? (
          <>
            <Line
              xInterval={xInterval}
              scale={scale}
              color={balanceColor}
              data={balanceData}
            />
            <Dots
              xInterval={xInterval}
              category='Trade Balance'
              scale={scale}
              color={balanceColor}
              data={balanceData}
              year={year}
              setYear={setYear}
              onHover={setTooltip}
            />
          </>
        ) : null}
        <HeaderBtn
          x={75}
          y={0}
          setShow={setShowExport}
          show={showExport}
          text='Export'
          color={exportColor}
        />
        <HeaderBtn
          x={150}
          y={0}
          setShow={setShowImport}
          show={showImport}
          text='Import'
          color={importColor}
        />
        <HeaderBtn
          x={225}
          y={0}
          width={100}
          setShow={setShowBalance}
          show={showBalance}
          text='Trade Balance'
          color={balanceColor}
        />
        {tooltip ? <Tooltip {...tooltip} /> : null}
      </svg>
    </div>
  );
};

export default Timeline;

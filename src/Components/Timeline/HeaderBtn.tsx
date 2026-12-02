/* eslint-disable react/no-unused-prop-types */
import React from 'react';

type HeaderBtnProps = {
  x: number;
  y: number;
  show: boolean;
  text: string;
  color: string;
  width?: number;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
};

const HeaderBtn = (props: HeaderBtnProps) => {
  const { color, setShow, show, text, x, y, width = 70 } = { ...props };
  const height = 16;
  const handleClick = (e: React.MouseEvent<SVGGElement, MouseEvent>) => {
    e.preventDefault();
    setShow(!show);
  };
  return (
    <g onClick={(e) => handleClick(e)}>
      <rect
        stroke={color}
        fill={show ? color : 'white'}
        width={width}
        height={height}
        y={y - height}
        x={x}
        rx='5'
        className='Button'
      />
      <text
        strokeWidth='0'
        fill={show ? 'white' : '#6b7489'}
        fontSize='12'
        fontWeight='bold'
        textAnchor='middle'
        dominantBaseline='text-after-edge'
        x={x + width / 2}
        y={y}
      >
        {text}
      </text>
    </g>
  );
};
export default HeaderBtn;

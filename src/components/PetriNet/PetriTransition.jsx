import React from 'react';
import { Rect, Text } from 'react-konva';

const PetriTransition = ({ id, x, y, enabled, onClick, label }) => {
  return (
    <>
      <Rect
        x={x-6} y={y-20} width={12} height={40}
        fill={enabled ? '#16a34a' : '#475569'}
        stroke={'#94a3b8'} strokeWidth={1}
        onClick={onClick}
      />
      <Text x={x-12} y={y+26} text={id} fontSize={14} fill={'#cbd5e1'} />
      <Text x={x-70} y={y+42} width={140} align="center" text={label} fontSize={12} fill={'#94a3b8'} />
    </>
  );
};
export default PetriTransition;

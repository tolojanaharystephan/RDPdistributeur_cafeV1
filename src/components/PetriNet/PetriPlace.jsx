import React from 'react';
import { Circle, Text } from 'react-konva';

const PetriPlace = ({ id, x, y, tokens, label }) => {
  return (
    <>
      <Circle
        x={x} y={y} radius={30}
        stroke={'#94a3b8'} strokeWidth={2}
        fill={'#0f172a'}
        shadowBlur={10} shadowColor={'black'}
      />
      <Text x={x-8} y={y-10} text={id} fontSize={14} fill={'#cbd5e1'} />
      <Text x={x-6} y={y+4} text={String(tokens)} fontSize={18} fill={'#f43f5e'} />
      <Text x={x-60} y={y+40} width={120} align="center" text={label} fontSize={12} fill={'#94a3b8'} />
    </>
  );
};
export default PetriPlace;

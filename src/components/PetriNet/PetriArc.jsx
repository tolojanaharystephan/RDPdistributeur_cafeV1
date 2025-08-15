import React from 'react';
import { Arrow } from 'react-konva';

const PetriArc = ({ from, to }) => {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const startOffset = from.radius ? from.radius : 30; // place radius default
  const endOffset = to.radius ? to.radius : 30;
  const startX = from.x + startOffset * Math.cos(angle);
  const startY = from.y + startOffset * Math.sin(angle);
  const endX = to.x - endOffset * Math.cos(angle);
  const endY = to.y - endOffset * Math.sin(angle);

  return (
    <Arrow
      points={[startX, startY, endX, endY]}
      pointerLength={10} pointerWidth={10}
      fill={'#94a3b8'} stroke={'#94a3b8'} strokeWidth={2}
    />
  );
};
export default PetriArc;

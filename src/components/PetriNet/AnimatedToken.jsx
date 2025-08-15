import React, { useEffect, useState } from 'react';
import { Circle } from 'react-konva';

const AnimatedToken = ({ from, to, status }) => {
  const [position, setPosition] = useState({ x: from.x, y: from.y });
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const duration = 600;
    const startTime = Date.now();
    const step = () => {
      const t = Math.min((Date.now() - startTime) / duration, 1);
      const ease = t<.5 ? 2*t*t : -1+(4-2*t)*t; // ease-in-out
      setPosition({
        x: from.x + (to.x - from.x) * ease,
        y: from.y + (to.y - from.y) * ease
      });
      setOpacity(status === 'consuming' ? 1 - 0.7*ease : 0.3 + 0.7*ease);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [from, to, status]);

  return (
    <Circle
      x={position.x} y={position.y}
      radius={8}
      fill={status === 'consuming' ? '#ef4444' : '#22c55e'}
      opacity={opacity}
      shadowColor="black"
      shadowBlur={5}
      shadowOpacity={0.35}
    />
  );
};

export default AnimatedToken;

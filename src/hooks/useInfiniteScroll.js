import { useEffect, useRef } from 'react';

export const useInfiniteScroll = (speed = 0.5) => {
  const containerRef = useRef(null);
  const animationFrameRef = useRef(null);
  const scrollAmountRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const autoScroll = () => {
      scrollAmountRef.current += speed;
      container.scrollLeft = scrollAmountRef.current;

      // Reset to beginning when halfway through (seamless loop)
      if (scrollAmountRef.current >= container.scrollWidth / 2) {
        scrollAmountRef.current = 0;
      }

      animationFrameRef.current = requestAnimationFrame(autoScroll);
    };

    animationFrameRef.current = requestAnimationFrame(autoScroll);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [speed]);

  return containerRef;
};

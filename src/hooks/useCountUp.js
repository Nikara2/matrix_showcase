import { useState, useEffect, useRef } from 'react';

/**
 * Hook for animated counter effect
 * @param {number} end - Target number
 * @param {number} duration - Animation duration in ms (default: 2000)
 * @param {boolean} shouldStart - Whether to start the animation (default: false)
 * @returns {number} current - Current animated value
 */
export const useCountUp = (end, duration = 2000, shouldStart = false) => {
  const [current, setCurrent] = useState(0);
  const startTimeRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (!shouldStart) {
      setCurrent(0);
      return;
    }

    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);

      // Easing function (easeOutExpo)
      const easeOutExpo = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

      const value = Math.floor(easeOutExpo * end);
      setCurrent(value);

      if (percentage < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [end, duration, shouldStart]);

  return current;
};

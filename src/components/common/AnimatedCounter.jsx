import { useState, useEffect, useRef } from 'react';
import { useCountUp } from '@hooks/useCountUp';

export const AnimatedCounter = ({ end, duration = 2000, prefix = '', suffix = '', className = '' }) => {
  const [shouldStart, setShouldStart] = useState(false);
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  const current = useCountUp(end, duration, shouldStart);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasAnimatedRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          setShouldStart(true);
          hasAnimatedRef.current = true;
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Format number with leading zero if less than 10
  const formatNumber = (num) => {
    if (end < 10 && num < 10) {
      return `0${num}`;
    }
    return num;
  };

  return (
    <span ref={ref} className={className}>
      {prefix}{formatNumber(current)}{suffix}
    </span>
  );
};

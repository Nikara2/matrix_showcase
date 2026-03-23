import { useState, useEffect, useRef } from 'react';

/**
 * Hook for scroll-based parallax depth effect
 * @param {number} index - Index of element in list (for stagger effect)
 * @param {number} delay - Delay multiplier for stagger (default: 0.1)
 * @returns {object} { ref, style, isVisible } - Ref, style object, and visibility state
 */
export const useScrollDepth = (index = 0, delay = 0.1) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Update visibility based on intersection
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    observer.observe(element);

    const handleScroll = () => {
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress (0 to 1)
      const elementCenter = rect.top + rect.height / 2;
      const progress = 1 - Math.max(0, Math.min(1, elementCenter / windowHeight));

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Calculate transform based on index and scroll progress
  const staggerDelay = index * delay;
  const adjustedProgress = Math.max(0, scrollProgress - staggerDelay);

  const translateY = isVisible ? 0 : 50;
  const opacity = isVisible ? 1 : 0;
  const scale = isVisible ? 1 : 0.95;

  // Parallax depth based on index
  const parallaxY = -scrollProgress * (20 + index * 5);

  const style = {
    transform: `translateY(${translateY + parallaxY}px) scale(${scale})`,
    opacity,
    transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${staggerDelay}s`,
  };

  return { ref, style, isVisible };
};

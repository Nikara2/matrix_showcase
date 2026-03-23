import { useState, useEffect, useRef } from 'react';

/**
 * Hook for 3D parallax effect based on mouse movement
 * @param {number} strength - Intensity of the parallax effect (default: 20)
 * @returns {object} { ref, style } - Ref to attach to element and style object
 */
export const useParallax3D = (strength = 20) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate distance from center
      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      // Apply parallax effect
      setPosition({
        x: deltaX * strength,
        y: deltaY * strength,
      });
    };

    const handleMouseLeave = () => {
      // Reset position when mouse leaves
      setPosition({ x: 0, y: 0 });
    };

    const element = ref.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [strength]);

  const style = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0) rotateX(${position.y * 0.5}deg) rotateY(${position.x * 0.5}deg)`,
    transition: 'transform 0.3s ease-out',
  };

  return { ref, style };
};

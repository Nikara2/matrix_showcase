import { useState, useEffect, useRef } from 'react';

export const useScrollAnimation = () => {
  const triggerRef = useRef(null);
  const [animations, setAnimations] = useState({
    box1: { opacity: 1, rotateY: 0, rotateX: 0, scale: 1, translateZ: 0 },
    box2: { opacity: 0, rotateY: 180, rotateX: 0, scale: 0.5, translateZ: -200 },
    box3: { opacity: 0, rotateY: -180, rotateX: 0, scale: 0.5, translateZ: -200 }
  });
  const [particles, setParticles] = useState([]);
  const lastPhaseRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const zone = triggerRef.current;
      if (!zone) return;

      const rect = zone.getBoundingClientRect();
      let progress = (window.innerHeight - rect.top) / rect.height;
      progress = Math.max(0, Math.min(1, progress));

      let newAnimations = {
        box1: { opacity: 0, rotateY: 0, rotateX: 0, scale: 1, translateZ: 0 },
        box2: { opacity: 0, rotateY: 0, rotateX: 0, scale: 1, translateZ: 0 },
        box3: { opacity: 0, rotateY: 0, rotateX: 0, scale: 1, translateZ: 0 }
      };

      // Determine current phase
      let currentPhase = 0;
      if (progress >= 0.33 && progress < 0.66) currentPhase = 1;
      else if (progress >= 0.66) currentPhase = 2;

      // Trigger particles on phase change
      if (currentPhase !== lastPhaseRef.current) {
        createParticleBurst();
        lastPhaseRef.current = currentPhase;
      }

      // Phase 1: Box 1 visible (0 - 0.33)
      if (progress < 0.33) {
        const p = progress / 0.33;
        newAnimations.box1 = {
          opacity: 1,
          rotateY: p * 360,
          rotateX: p * 20,
          scale: 1,
          translateZ: 0
        };
        newAnimations.box2 = {
          opacity: 0,
          rotateY: 90,
          rotateX: 0,
          scale: 0.5,
          translateZ: -200
        };
        newAnimations.box3 = {
          opacity: 0,
          rotateY: -90,
          rotateX: 0,
          scale: 0.5,
          translateZ: -200
        };
      }
      // Phase 2: Transition box 1 → 2 (0.33 - 0.66)
      else if (progress < 0.66) {
        const p = (progress - 0.33) / 0.33;
        newAnimations.box1 = {
          opacity: 1 - p,
          rotateY: 360 + (p * 180),
          rotateX: 20 - (p * 20),
          scale: 1 - (p * 0.5),
          translateZ: -(p * 200)
        };
        newAnimations.box2 = {
          opacity: p,
          rotateY: 90 - (p * 90),
          rotateX: p * 15,
          scale: 0.5 + (p * 0.5),
          translateZ: -200 + (p * 200)
        };
        newAnimations.box3 = {
          opacity: 0,
          rotateY: -90,
          rotateX: 0,
          scale: 0.5,
          translateZ: -200
        };
      }
      // Phase 3: Transition box 2 → 3 (0.66 - 1)
      else {
        const p = (progress - 0.66) / 0.34;
        newAnimations.box1 = {
          opacity: 0,
          rotateY: 540,
          rotateX: 0,
          scale: 0.5,
          translateZ: -200
        };
        newAnimations.box2 = {
          opacity: 1 - p,
          rotateY: p * -180,
          rotateX: 15 - (p * 15),
          scale: 1 - (p * 0.5),
          translateZ: -(p * 200)
        };
        newAnimations.box3 = {
          opacity: p,
          rotateY: -90 + (p * 90),
          rotateX: p * 10,
          scale: 0.5 + (p * 0.5),
          translateZ: -200 + (p * 200)
        };
      }

      setAnimations(newAnimations);
    };

    const createParticleBurst = () => {
      const newParticles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: 50,
        y: 50,
        velocityX: (Math.random() - 0.5) * 100,
        velocityY: (Math.random() - 0.5) * 100,
        size: Math.random() * 6 + 2,
        life: 1
      }));

      setParticles((prev) => [...prev, ...newParticles]);

      // Remove particles after animation
      setTimeout(() => {
        setParticles((prev) =>
          prev.filter((p) => !newParticles.find((np) => np.id === p.id))
        );
      }, 1000);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Legacy support: export opacities for backward compatibility
  const opacities = {
    box1: animations.box1.opacity,
    box2: animations.box2.opacity,
    box3: animations.box3.opacity
  };

  return { triggerRef, opacities, animations, particles };
};

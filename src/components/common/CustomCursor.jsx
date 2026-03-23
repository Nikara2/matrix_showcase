import { useState, useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState([]);
  const particleIdRef = useRef(0);
  const lastPositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId;
    let particleInterval;

    const handleMouseMove = (e) => {
      const newPosition = { x: e.clientX, y: e.clientY };
      setPosition(newPosition);

      // Calculate distance moved
      const distance = Math.sqrt(
        Math.pow(newPosition.x - lastPositionRef.current.x, 2) +
        Math.pow(newPosition.y - lastPositionRef.current.y, 2)
      );

      // Create particle trail if mouse is moving
      if (distance > 5) {
        createParticle(newPosition.x, newPosition.y);
        lastPositionRef.current = newPosition;
      }
    };

    const createParticle = (x, y) => {
      const particle = {
        id: particleIdRef.current++,
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        size: Math.random() * 4 + 2,
        opacity: 1,
        velocityX: (Math.random() - 0.5) * 2,
        velocityY: (Math.random() - 0.5) * 2,
        life: 1
      };

      setParticles((prev) => [...prev.slice(-20), particle]);
    };

    const updateParticles = () => {
      setParticles((prev) =>
        prev
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.velocityX,
            y: particle.y + particle.velocityY,
            opacity: particle.life,
            life: particle.life - 0.02
          }))
          .filter((particle) => particle.life > 0)
      );

      animationFrameId = requestAnimationFrame(updateParticles);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.classList.contains('interactive') ||
        target.closest('a') ||
        target.closest('button');

      setIsHovering(isInteractive);
    };

    // Start particle animation loop
    updateParticles();

    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Particles trail */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity
          }}
        />
      ))}

      {/* Custom cursor */}
      <div
        className={`${styles.cursor} ${isHovering ? styles.cursorHover : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      >
        {/* Outer ring */}
        <div className={styles.cursorRing}></div>

        {/* Center crosshair */}
        <div className={styles.cursorCross}>
          <div className={styles.crossHorizontal}></div>
          <div className={styles.crossVertical}></div>
        </div>

        {/* Center dot */}
        <div className={styles.cursorDot}></div>

        {/* Glow effect */}
        <div className={styles.cursorGlow}></div>
      </div>

      {/* Cursor follower (delayed) */}
      <div
        className={`${styles.cursorFollower} ${isHovering ? styles.followerHover : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      ></div>
    </>
  );
};

export default CustomCursor;

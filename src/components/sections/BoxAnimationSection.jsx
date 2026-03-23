import { useScrollAnimation } from '@hooks/useScrollAnimation';
import { IMAGES } from '@data/constants';
import styles from './BoxAnimationSection.module.css';

export const BoxAnimationSection = () => {
  const { triggerRef, animations, particles } = useScrollAnimation();

  const getTransform = (anim) => {
    return `
      perspective(1000px)
      rotateY(${anim.rotateY}deg)
      rotateX(${anim.rotateX}deg)
      scale(${anim.scale})
      translateZ(${anim.translateZ}px)
    `.trim();
  };

  return (
    <div className={styles.scrollTrigger} ref={triggerRef}>
      <div className={styles.boxAnimation}>
        {/* Particles */}
        <div className={styles.particleContainer}>
          {particles.map((particle) => (
            <div
              key={particle.id}
              className={styles.particle}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                '--velocity-x': `${particle.velocityX}px`,
                '--velocity-y': `${particle.velocityY}px`
              }}
            />
          ))}
        </div>

        {/* Box 1 */}
        <img
          id="box1"
          className={styles.boxLayer}
          src={IMAGES.carton1}
          alt="Carton 1"
          style={{
            opacity: animations.box1.opacity,
            transform: getTransform(animations.box1)
          }}
        />

        {/* Box 2 */}
        <img
          id="box2"
          className={styles.boxLayer}
          src={IMAGES.carton2}
          alt="Carton 2"
          style={{
            opacity: animations.box2.opacity,
            transform: getTransform(animations.box2)
          }}
        />

        {/* Box 3 */}
        <img
          id="box3"
          className={styles.boxLayer}
          src={IMAGES.carton3}
          alt="Carton 3"
          style={{
            opacity: animations.box3.opacity,
            transform: getTransform(animations.box3)
          }}
        />

        {/* Glow effect */}
        <div
          className={styles.glowEffect}
          style={{
            opacity: Math.max(animations.box1.opacity, animations.box2.opacity, animations.box3.opacity)
          }}
        ></div>
      </div>
    </div>
  );
};

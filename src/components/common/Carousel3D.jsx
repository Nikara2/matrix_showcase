import { useState, useEffect } from 'react';
import styles from './Carousel3D.module.css';

export const Carousel3D = ({ items, renderItem, autoPlay = true, autoPlayInterval = 3000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isHovered) return;

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, items.length, isHovered]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const getCardStyle = (index) => {
    const diff = index - activeIndex;
    const totalItems = items.length;

    // Normalize diff to be in range [-totalItems/2, totalItems/2]
    let normalizedDiff = diff;
    if (Math.abs(diff) > totalItems / 2) {
      normalizedDiff = diff > 0 ? diff - totalItems : diff + totalItems;
    }

    // Calculate position and transformations
    const distance = Math.abs(normalizedDiff);
    const sign = normalizedDiff > 0 ? 1 : -1;

    // Active card (center)
    if (distance === 0) {
      return {
        transform: 'translateX(0) translateZ(0) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 10,
      };
    }

    // Side cards
    const translateX = sign * (280 + (distance - 1) * 200); // Spacing between cards (increased)
    const translateZ = -200 * distance; // Depth (increased)
    const rotateY = sign * 50 * Math.min(distance, 1); // Rotation (slightly increased)
    const scale = 1 - (distance * 0.12); // Scale down (less aggressive)
    const opacity = Math.max(0.4, 1 - (distance * 0.25)); // Fade out (less aggressive)

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 10 - distance,
    };
  };

  return (
    <div
      className={styles.carouselContainer}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.carouselWrapper}>
        <div className={styles.carousel}>
          {items.map((item, index) => (
            <div
              key={item.id || index}
              className={`${styles.carouselItem} ${index === activeIndex ? styles.active : ''}`}
              style={getCardStyle(index)}
              onClick={() => setActiveIndex(index)}
            >
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        className={`${styles.navButton} ${styles.prevButton}`}
        onClick={handlePrev}
        aria-label="Previous"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <button
        className={`${styles.navButton} ${styles.nextButton}`}
        onClick={handleNext}
        aria-label="Next"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      {/* Indicators */}
      <div className={styles.indicators}>
        {items.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === activeIndex ? styles.activeIndicator : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

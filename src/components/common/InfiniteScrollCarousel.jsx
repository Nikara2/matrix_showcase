import { useInfiniteScroll } from '@hooks/useInfiniteScroll';
import styles from './InfiniteScrollCarousel.module.css';

export const InfiniteScrollCarousel = ({ items, speed, renderItem }) => {
  const containerRef = useInfiniteScroll(speed);

  return (
    <div className={styles.carouselContainer} ref={containerRef}>
      {items.map((item, index) => (
        <div key={`original-${index}`} className={styles.carouselItem}>
          {renderItem(item)}
        </div>
      ))}
      {/* Duplicate items for seamless infinite scroll */}
      {items.map((item, index) => (
        <div key={`duplicate-${index}`} className={styles.carouselItem}>
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
};

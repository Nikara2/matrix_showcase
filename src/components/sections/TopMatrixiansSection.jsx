import { topMatrixians } from '@data/topMatrixians';
import { TopCard } from '@components/common/TopCard';
import { Carousel3D } from '@components/common/Carousel3D';
import styles from './TopMatrixiansSection.module.css';

export const TopMatrixiansSection = () => {
  return (
    <div className={styles.topMatrix}>
      <p className="regular_48">Top Matrixians</p>

      <Carousel3D
        items={topMatrixians}
        renderItem={(item) => <TopCard name={item.name} image={item.image} />}
        autoPlay={true}
        autoPlayInterval={2500}
      />
    </div>
  );
};

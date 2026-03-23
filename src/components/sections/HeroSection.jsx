import { IMAGES } from '@data/constants';
import { MatrixRain } from '@components/common/MatrixRain';
import styles from './HeroSection.module.css';

export const HeroSection = () => {
  return (
    <section id="home" className={styles.hero}>
      <MatrixRain opacity={0.15} />
      <div className={styles.left}>
        <h1 className="titre">Join The</h1>
        <h1 className="titre">MATRIX</h1>
        <p className="regular_20" style={{ width: '566px' }}>
          Here, developers transform real-world problems into concrete solutions.<br />
          We build fast, we test in the field, we fail without excuses, and we learn without ego.
        </p>
        <p className="regular_24">Matrix Never Sleeps!</p>
        <div className={styles.banner}>
          <a href="#">
            <img src={IMAGES.banner} alt="Join Matrix" />
          </a>
        </div>
      </div>
      <div className={styles.right}>
        <img src={IMAGES.heroBackground} alt="" />
      </div>
    </section>
  );
};

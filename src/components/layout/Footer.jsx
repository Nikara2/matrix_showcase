import { STATS, IMAGES } from '@data/constants';
import { AnimatedCounter } from '@components/common/AnimatedCounter';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <section id="about" className={styles.footer}>
      {/* Vision Section */}
      <div className={styles.vision}>
        <div className={styles.left}>
          <div className={styles.bar}></div>
          <img src={IMAGES.footerIcon} alt="" />
        </div>
        <div className={styles.right}>
          <div className={styles.readme}>
            <p className="regular_48">README.md</p>
            <div className={styles.bar}></div>
          </div>
          <div className={styles.box1}>
            <p className="regular_20">
              Matrix is a Software Engineering club designed as a system.
              A system where speed, rigor, and real-world execution define your value.
            </p>
          </div>
          <div className={styles.textBox}>
            <p className="regular_24">PHILOSOPHY</p>
            <p className="regular_12">We don't chase comfort. We chase mastery.</p>
          </div>
          <div className={styles.textBox}>
            <p className="regular_24">VISION</p>
            <p className="regular_12">Build engineers capable of competing globally.</p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className={styles.stats}>
        <div className={styles.statsBox}>
          <p className="semi_blod_64">
            <AnimatedCounter end={STATS.activeMembers} duration={2500} />
          </p>
          <p className="semi_blod_32">Active Members</p>
        </div>
        <div className={styles.statsBox}>
          <p className="semi_blod_64">
            <AnimatedCounter end={STATS.completedProjects} duration={2500} />
          </p>
          <p className="semi_blod_32">Completed Projects</p>
        </div>
      </div>

      {/* Copyright Section */}
      <div className={styles.bottom}>
        <div className={styles.line}></div>
        <div className={styles.copyright}>
          <p className="regular_20">© 2026 Matrix. All rights reserved.</p>
          <a href="#">
            <img src={IMAGES.githubIcon} alt="GitHub" />
          </a>
        </div>
      </div>
    </section>
  );
};

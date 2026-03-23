import styles from './LatestDeploymentsSection.module.css';

export const LatestDeploymentsSection = () => {
  return (
    <div id="projects" className={styles.latestWork}>
      <div className={styles.deployment}>
        <div className={styles.rec}></div>
        <p className="regular_48">LATEST DEPLOYMENTS</p>
      </div>
      <p className="regular_24_white">Concrete evidence of our technical expertise.</p>
    </div>
  );
};

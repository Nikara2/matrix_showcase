import { SocialLinks } from './SocialLinks';
import styles from './MemberCard.module.css';

export const MemberCard = ({ name, role, bio, image, github, linkedin, index = 0, onClick }) => {
  return (
    <div
      className={styles.memberCard}
      onClick={onClick}
      style={{ '--card-index': index }}
    >
      <div className={styles.imageContainer}>
        <img className={styles.memberImage} src={image} alt={name} />
        <div className={styles.scanningBorder}></div>
        <div className={styles.hoverOverlay}>
          <span className={styles.viewDetails}>View Details</span>
        </div>
      </div>
      <div className={styles.info}>
        <p className="regular_16">{role}</p>
        <p className="semi_blod_20">{name}</p>
        <p className="regular_12">{bio}</p>
        <SocialLinks github={github} linkedin={linkedin} />
      </div>
    </div>
  );
};

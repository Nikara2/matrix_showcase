import { useEffect } from 'react';
import { SocialLinks } from './SocialLinks';
import styles from './MemberModal.module.css';

export const MemberModal = ({ member, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !member) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>

        <div className={styles.modalHeader}>
          <div className={styles.avatarContainer}>
            <img src={member.image} alt={member.name} className={styles.avatar} />
            <div className={styles.scanningBorder}></div>
          </div>
          <div className={styles.headerInfo}>
            <h2 className="semi_blod_32">{member.name}</h2>
            <p className={`regular_20 ${styles.role}`}>{member.role}</p>
            <SocialLinks github={member.github} linkedin={member.linkedin} />
          </div>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.section}>
            <h3 className="regular_24">About</h3>
            <p className="regular_16">{member.bioExtended || member.bio}</p>
          </div>

          {member.skills && member.skills.length > 0 && (
            <div className={styles.section}>
              <h3 className="regular_24">Skills</h3>
              <div className={styles.skillsGrid}>
                {member.skills.map((skill, index) => (
                  <span key={index} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {member.projects && member.projects.length > 0 && (
            <div className={styles.section}>
              <h3 className="regular_24">Recent Projects</h3>
              <ul className={styles.projectsList}>
                {member.projects.map((project, index) => (
                  <li key={index} className="regular_16">
                    <span className={styles.projectBullet}>▸</span>
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

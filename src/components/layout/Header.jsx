import { useMobileMenu } from '@hooks/useMobileMenu';
import { useParallax3D } from '@hooks/useParallax3D';
import { IMAGES } from '@data/constants';
import styles from './Header.module.css';

export const Header = () => {
  const { isMenuOpen, toggleMenu, closeMenu } = useMobileMenu();
  const logoParallax = useParallax3D(15);

  const handleLinkClick = () => {
    closeMenu();
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo} ref={logoParallax.ref}>
          <img src={IMAGES.logo} alt="Matrix Logo" style={logoParallax.style} />
        </div>

        <div
          className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={`${styles.links} ${isMenuOpen ? styles.active : ''}`}>
          <span className={styles.closeBtn} onClick={closeMenu}>&times;</span>
          <a className="regular_14 underline-long" href="#home" onClick={handleLinkClick}>Home</a>
          <a className="regular_14 underline-long" href="#members" onClick={handleLinkClick}>Members</a>
          <a className="regular_14 underline-long" href="#projects" onClick={handleLinkClick}>Projects</a>
          <a className="regular_14 underline-long" href="#about" onClick={handleLinkClick}>About</a>
          <div className={styles.union}>
            <img src={IMAGES.union} alt="" />
            <img src={IMAGES.union} alt="" />
          </div>
          <div className={styles.joinHub}>
            <a className="regular_14" href="#">Join Hub</a>
          </div>
        </div>
      </header>

      <div
        className={`${styles.menuOverlay} ${isMenuOpen ? styles.active : ''}`}
        onClick={closeMenu}
      />
    </>
  );
};

import { useTheme } from '@/context/ThemeContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          SurajApp
        </div>
        
        <div className={styles.navLinks}>
          <a href="/" className={styles.navLink}>Home</a>
          <a href="/about" className={styles.navLink}>About</a>
          <div className={styles.dropdown}>
            <a href="/services" className={styles.navLink}>
              Services ▼
            </a>
            <div className={styles.dropdownContent}>
              <a href="/services/web-development">Web Development</a>
              <a href="/services/mobile-development">Mobile Development</a>
              <a href="/services/consulting">Consulting</a>
            </div>
          </div>
          <a href="/contact" className={styles.navLink}>Contact</a>
        </div>
        
        <button 
          className={styles.darkModeToggle}
          onClick={toggleDarkMode}
        >
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar; 
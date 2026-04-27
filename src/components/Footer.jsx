import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.name}>Scarlett Rocha</span>
        <div className={styles.links}>
          <a href="https://linkedin.com/in/scarlett-rocha-24b382269" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/Scarlettmr1" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:Scarlettmr1@gmail.com">Email</a>
        </div>
        <span className={styles.copy}>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}

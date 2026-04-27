import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <motion.p className={styles.eyebrow} {...fadeUp(0.1)}>
              Website Designer
            </motion.p>
            <motion.h1 className={styles.headline} {...fadeUp(0.2)}>
              Hi, I'm Scarlett Rocha.
            </motion.h1>
            <motion.p className={styles.sub} {...fadeUp(0.35)}>
              I design clean, purposeful websites that connect people to what matters.
              Based in Florida — open to opportunities.
            </motion.p>
            <motion.div className={styles.ctas} {...fadeUp(0.45)}>
              <Link to="/projects" className={styles.btnPrimary}>View My Work</Link>
              <Link to="/contact" className={styles.btnSecondary}>Get in Touch</Link>
            </motion.div>
          </div>

          <motion.div
            className={styles.heroImage}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >

            <div className={styles.photoPlaceholder}>
              <img src="/scarlett.jpeg" alt="Scarlett Rocha" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.marqueeSection}>
        <div className={styles.marqueeTrack}>
          {['Web Design', 'UI/UX', 'Figma', 'React', 'Responsive Layouts', 'Branding', 'Prototyping', 'Web Design', 'UI/UX', 'Figma', 'React', 'Responsive Layouts', 'Branding', 'Prototyping'].map((t, i) => (
            <span key={i} className={styles.marqueeItem}>{t}</span>
          ))}
        </div>
      </section>

      <section className={styles.selected}>
        <div className="container">
          <motion.h2
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Selected Work
          </motion.h2>
          <div className={styles.grid}>
            {[
              { title: 'To-Do List App', tag: 'Web Design', desc: 'A task management app built with React that lets users add, complete, and delete tasks.', image: '/todolist-app.png' },
              { title: 'Quiz App', tag: 'Web Design', desc: 'An interactive quiz app built with React that presents multiple-choice questions and tracks your score.', image: '/quiz-app.png' },
              { title: 'Exercise Tracker', tag: 'Web Design', desc: 'A fitness tracking app built with React that lets users log workouts and monitor their progress.', image: '/exercise-app.png' },
              { title: 'Restaurant Menu Page', tag: 'Web Design', desc: 'A responsive restaurant menu page displaying food categories, item descriptions, and pricing.', image: '/menu-app.png' },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                className={styles.card}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <div className={styles.cardImage}>
                  <img src={p.image} alt={p.title} />
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.tag}>{p.tag}</span>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardDesc}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link to="/projects" className={styles.btnSecondary}>See All Projects →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Projects.module.css';

const projects = [
  {
    id: 1,
    title: 'Todo list',
    category: 'React Exercise',
    year: '2026',
    desc: 'A task management app built with React that lets users add, complete, and delete tasks. Features real-time input handling and a clean, minimal interface for staying organized.',
    tags: ['React', 'HTML', 'CSS', 'Javascript'],
    link: 'https://github.com/Scarlettmr1/todolist.git',
    live: 'https://scarlettmr1.github.io/todolist/',
    image: '/todolist-app.png',
  },
  {
    id: 2,
    title: 'Quiz App',
    category: 'React Exercise',
    year: '2026',
    desc: 'An interactive quiz app built with React that presents multiple-choice questions, tracks your score, and displays results at the end. Designed for a smooth, engaging user experience.',
    tags: ['React', 'Quiz', 'Javascript'],
    link: 'https://github.com/Scarlettmr1/Quiz-app.git',
    live: 'https://quiz-react-exercise.netlify.app',
    image: '/quiz-app.png',
  },
  {
    id: 3,
    title: 'Exercise Tracker',
    category: 'React Exercise',
    year: '2026',
    desc: 'A fitness tracking app built with React that lets users log workouts and monitor their progress over time. Features an intuitive layout designed to keep users motivated and consistent.',
    tags: ['React', 'HTML', 'Javascript'],
    link: 'https://github.com/Scarlettmr1/react-exercise-app.git',
    live: 'https://scarlettmr1.github.io/exercise-app',
    image: '/exercise-app.png',
  },
  {
    id: 4,
    title: 'Menu Page',
    category: 'React Exercise',
    year: '2026',
    desc: 'A responsive restaurant menu page built with React that displays food categories, item descriptions, and pricing in a clean, easy-to-navigate layout. Designed with the customer experience in mind.',
    tags: ['React', 'Javascript', 'Github'],
    link: 'https://github.com/Scarlettmr1/React-Menu-App.git',
    image: '/menu-app.png',

  },
];

const categories = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <main className={styles.page}>
      <div className="container">

        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.eyebrow}>Work</p>
            <h1 className={styles.headline}>Projects</h1>
          </motion.div>

          <motion.div
            className={styles.filters}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {categories.map(cat => (
              <button
                key={cat}
                className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <><motion.article
                key={p.id}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                layout
              >
                <div className={styles.cardImage}>
                  {p.image
                    ? <img src={p.image} alt={p.title} />
                    : <span>Project image</span>
                  }
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.tag}>{p.category}</span>
                    <span className={styles.year}>{p.year}</span>
                  </div>
                  <h2 className={styles.cardTitle}>{p.title}</h2>
                  <p className={styles.cardDesc}>{p.desc}</p>
                  <div className={styles.chips}>
                    {p.tags.map(t => <span key={t} className={styles.chip}>{t}</span>)}
                  </div>
                  <div className={styles.cardLinks}>
                    {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>GitHub →</a>}
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>Live Site →</a>}
                  </div>
                </div>
              </motion.article><div className={styles.divider} /></>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </main>
  );
}

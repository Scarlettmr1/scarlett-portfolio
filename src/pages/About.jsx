import { motion } from 'framer-motion';
import styles from './About.module.css';

const skills = [
  { category: 'Design', items: ['Figma', 'Adobe Premiere', 'Wireframing', 'Prototyping', 'User Research'] },
  { category: 'Development', items: ['HTML & CSS', 'JavaScript', 'React', 'Responsive Design', 'Git'] },
  { category: 'Tools', items: ['VS Code', 'Canva', 'React', 'AI (i .e. Claude)'] },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  return (
    <main className={styles.page}>
      <div className="container">

        <section className={styles.intro}>
          <motion.div className={styles.introText} {...fadeUp(0)}>
            <p className={styles.eyebrow}>About</p>
            <h1 className={styles.headline}>Designing for people,<br />not just screens.</h1>
          </motion.div>
          <motion.div className={styles.introBio} {...fadeUp(0.15)}>
            <p>
              Hi, I'm Scarlett, a website designer passionate about creating digital experiences
              that feel both beautiful and effortless. I care deeply about the intersection
              of aesthetics and usability.
            </p>
            <p>
              Hi, I'm Scarlett, a Digital Design student at UCF with a passion for the creative
              side of web design. I'm drawn to visual development and project strategy, and I love
              the process of turning an idea into something that's both functional and visually
              compelling. Originally from Miami, I'm currently based in Deltona, FL.
            </p>
            <p>
              I'm actively looking for internship opportunities where I can grow, contribute, and
              learn from people who are passionate about the design world. I'm eager to take on
              new challenges and bring fresh ideas to the table.
            </p>
            <p>
              When I'm not designing, you can still find me at my computer, whether that's gaming
              or picking up new coding skills. I believe staying curious outside of work only makes
              you better at it.
            </p>
          </motion.div>
        </section>

        <motion.div className={styles.divider} {...fadeUp(0)} />

        <section className={styles.skillsSection}>
          <motion.h2 className={styles.sectionLabel} {...fadeUp(0)}>Skills & Tools</motion.h2>
          <div className={styles.skillsGrid}>
            {skills.map((group, i) => (
              <motion.div key={group.category} className={styles.skillGroup} {...fadeUp(i * 0.1)}>
                <h3 className={styles.skillCategory}>{group.category}</h3>
                <ul className={styles.skillList}>
                  {group.items.map(s => <li key={s}>{s}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.div className={styles.divider} {...fadeUp(0)} />

        <section className={styles.experienceSection}>
          <motion.h2 className={styles.sectionLabel} {...fadeUp(0)}>Education</motion.h2>
          <div className={styles.timeline}>
            {[
              { year: '2023–Present', role: 'B.S. Digital Design', org: 'University of Central Florida' },
              { year: '2026', role: 'Web Design Course', org: 'UCF — React Portfolio Project' },
              { year: '2026', role: 'Seeking Internship', org: 'Open to Opportunities' },
            ].map((e, i) => (
              <motion.div key={i} className={styles.timelineItem} {...fadeUp(i * 0.1)}>
                <span className={styles.timelineYear}>{e.year}</span>
                <div className={styles.timelineContent}>
                  <strong>{e.role}</strong>
                  <span>{e.org}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

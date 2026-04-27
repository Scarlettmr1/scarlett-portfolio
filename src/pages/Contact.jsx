import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';

const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email.';
  }
  if (!fields.message.trim()) errors.message = 'Message is required.';
  else if (fields.message.trim().length < 20) errors.message = 'Message must be at least 20 characters.';
  return errors;
};

export default function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <main className={styles.page}>
      <div className="container">
        <div className={styles.layout}>

          <motion.div
            className={styles.left}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.eyebrow}>Contact</p>
            <h1 className={styles.headline}>Let's work<br />together.</h1>
            <p className={styles.sub}>
              Have a project in mind, a question, or just want to say hello?
              I'd love to hear from you.
            </p>

            <div className={styles.details}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Email</span>
                <a href="mailto:Scarlettmr1@gmail.com" className={styles.detailValue}>Scarlettmr1@gmail.com</a>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Location</span>
                <span className={styles.detailValue}>Florida, USA</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Availability</span>
                <span className={styles.detailValue}>Open to opportunities</span>
              </div>
            </div>

            <div className={styles.socials}>
              <a href="https://linkedin.com/in/scarlett-rocha-24b382269" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/Scarlettmr1" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>

          </motion.div>

          <motion.div
            className={styles.right}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                className={styles.success}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className={styles.successIcon}>✓</p>
                <h2>Message sent!</h2>
                <p>Thanks for reaching out — I'll be in touch soon.</p>
                <button className={styles.resetBtn} onClick={() => { setSubmitted(false); setFields({ name: '', email: '', subject: '', message: '' }); }}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label}>Name</label>
                    <input
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      type="text"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Email</label>
                    <input
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      type="email"
                      name="email"
                      value={fields.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Subject <span className={styles.optional}>(optional)</span></label>
                  <input
                    className={styles.input}
                    type="text"
                    name="subject"
                    value={fields.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                    name="message"
                    value={fields.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or just say hi..."
                    rows={6}
                  />
                  {errors.message && <span className={styles.error}>{errors.message}</span>}
                </div>

                <button type="submit" className={styles.submit} disabled={loading}>
                  {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div >
    </main >
  );
}

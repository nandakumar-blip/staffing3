import { Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import styles from './Testimonials.module.scss';

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>What People Say</p>
          <h2 className={styles.title}>Trusted by Thousands</h2>
          <p className={styles.subtitle}>
            From first-time job seekers to senior executives — here is what our clients and candidates say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.card}>
              <Quote size={28} className={styles.quoteIcon} style={{ color: t.color }} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>
                    {t.title} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

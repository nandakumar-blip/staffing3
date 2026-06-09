import { UserPlus, Handshake, Trophy } from 'lucide-react';
import styles from './HowItWorks.module.scss';

const STEPS = [
  {
    number: 1,
    Icon: UserPlus,
    title: 'Create Your Profile',
    description:
      'Share your skills, experience, salary expectations, and career goals with us. It takes less than 10 minutes — no resume required to start.',
    color: '#185FA5',
    bg: '#E6F1FB',
  },
  {
    number: 2,
    Icon: Handshake,
    title: 'We Match You',
    description:
      'Our specialist recruiters review your profile and identify the best-fit opportunities from our network of 500+ employer partners. No spray-and-pray.',
    color: '#1D9E75',
    bg: '#E1F5EE',
  },
  {
    number: 3,
    Icon: Trophy,
    title: 'Land Your Role',
    description:
      "We prep you for interviews, negotiate offers on your behalf, and support your onboarding. Our job isn't done until you're settled and successful.",
    color: '#534AB7',
    bg: 'rgba(83, 74, 183, 0.1)',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Our Process</p>
          <h2 className={styles.title}>How It Works</h2>
          <p className={styles.subtitle}>
            We have helped over 12,000 professionals find their next role. Here is how we do it.
          </p>
        </div>

        <div className={styles.steps}>
          {STEPS.map((step, i) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepNumber} style={{ background: step.bg, color: step.color }}>
                <step.Icon size={28} />
              </div>
              {i < STEPS.length - 1 && <div className={styles.connector} aria-hidden="true" />}
              <div className={styles.stepContent}>
                <span className={styles.stepLabel} style={{ color: step.color }}>
                  Step {step.number}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

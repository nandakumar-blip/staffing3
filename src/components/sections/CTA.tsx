import { ArrowRight, Users, Briefcase } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './CTA.module.scss';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.panel}>
            <div className={styles.iconWrap} style={{ background: 'rgba(255,255,255,0.15)' }}>
              <Briefcase size={28} />
            </div>
            <h2 className={styles.panelTitle}>Looking for Your Next Role?</h2>
            <p className={styles.panelDesc}>
              Upload your resume and let our recruiters do the heavy lifting. Access 1,000+ exclusive roles not posted anywhere else.
            </p>
            <ul className={styles.features}>
              <li>Free for all job seekers</li>
              <li>Get matched in as little as 48 hours</li>
              <li>Personalized career coaching included</li>
            </ul>
            <Button href="/jobs" variant="outlineWhite" size="lg">
              Start Your Job Search
              <ArrowRight size={18} />
            </Button>
          </div>

          <div className={`${styles.panel} ${styles.panelGreen}`}>
            <div className={styles.iconWrap} style={{ background: 'rgba(255,255,255,0.15)' }}>
              <Users size={28} />
            </div>
            <h2 className={styles.panelTitle}>Need to Hire Top Talent?</h2>
            <p className={styles.panelDesc}>
              Tell us who you need and we will have qualified candidates in your inbox within 5 business days — guaranteed.
            </p>
            <ul className={styles.features}>
              <li>Pre-screened, reference-checked candidates</li>
              <li>Direct hire, contract, and temp staffing</li>
              <li>90-day placement guarantee</li>
            </ul>
            <Button href="/jobs" variant="outlineWhite" size="lg">
              Hire With TalentBridge
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

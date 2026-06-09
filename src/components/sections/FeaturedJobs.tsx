import { ArrowRight } from 'lucide-react';
import { getFeaturedJobs } from '@/data/jobs';
import JobCard from '@/components/jobs/JobCard';
import Button from '@/components/ui/Button';
import styles from './FeaturedJobs.module.scss';

export default function FeaturedJobs() {
  const jobs = getFeaturedJobs();

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Open Positions</p>
            <h2 className={styles.title}>Featured Jobs</h2>
            <p className={styles.subtitle}>
              Hand-picked opportunities from our top employer partners — updated daily.
            </p>
          </div>
          <Button href="/jobs" variant="outline" size="md">
            View All Jobs
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className={styles.grid}>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} featured />
          ))}
        </div>

        <div className={styles.footer}>
          <Button href="/jobs" variant="primary" size="lg">
            Browse All Open Positions
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { MapPin, Clock, DollarSign, Wifi, Zap } from 'lucide-react';
import { Job } from '@/types';
import styles from './JobCard.module.scss';

interface JobCardProps {
  job: Job;
  featured?: boolean;
}

const TYPE_LABELS: Record<Job['type'], string> = {
  'full-time':    'Full Time',
  'contract':     'Contract',
  'temp':         'Temporary',
  'temp-to-hire': 'Temp-to-Hire',
};

export default function JobCard({ job, featured = false }: JobCardProps) {
  const salaryFormatted = `$${(job.salary.min / 1000).toFixed(0)}K – $${(job.salary.max / 1000).toFixed(0)}K`;
  const daysAgo = Math.round(
    (Date.now() - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24)
  );
  const postedLabel = daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo}d ago`;

  return (
    <Link href={`/jobs/${job.id}`} className={`${styles.card} ${featured ? styles.featured : ''}`}>
      <div className={styles.top}>
        <div className={styles.avatar} data-industry={job.industry}>
          {job.companyInitials}
        </div>
        <div className={styles.meta}>
          <p className={styles.company}>{job.company}</p>
          <p className={styles.location}>
            <MapPin size={13} />
            {job.location}
          </p>
        </div>
        <div className={styles.badges}>
          {job.urgency === 'urgent' && (
            <span className={styles.urgentBadge}>
              <Zap size={11} />
              Urgent
            </span>
          )}
          {job.remote && (
            <span className={styles.remoteBadge}>
              <Wifi size={11} />
              Remote
            </span>
          )}
        </div>
      </div>

      <h3 className={styles.title}>{job.title}</h3>
      <p className={styles.industry}>{job.industry}</p>

      <div className={styles.bottom}>
        <span className={`${styles.typeBadge} ${styles[job.type.replace(/-/g, '')]}`}>
          <Clock size={12} />
          {TYPE_LABELS[job.type]}
        </span>
        <span className={styles.salary}>
          <DollarSign size={13} />
          {salaryFormatted}
        </span>
        <span className={styles.posted}>{postedLabel}</span>
      </div>
    </Link>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  MapPin, Clock, DollarSign, Wifi, Zap, Calendar,
  ChevronLeft, CheckCircle2, Building2
} from 'lucide-react';
import { getJobById, getRelatedJobs } from '@/data/jobs';
import JobCard from '@/components/jobs/JobCard';
import Button from '@/components/ui/Button';
import styles from './page.module.scss';

interface Props {
  params: { id: string };
}

const TYPE_LABELS: Record<string, string> = {
  'full-time':    'Full Time',
  'contract':     'Contract',
  'temp':         'Temporary',
  'temp-to-hire': 'Temp-to-Hire',
};

const INDUSTRY_COLORS: Record<string, string> = {
  Technology: '#185FA5',
  Healthcare: '#1D9E75',
  Finance:    '#534AB7',
  Marketing:  '#b7891a',
  Operations: '#4b5563',
  Sales:      '#dc2626',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = getJobById(params.id);
  if (!job) return { title: 'Job Not Found' };
  return {
    title: `${job.title} at ${job.company}`,
    description: job.description.slice(0, 160),
  };
}

export default function JobDetailPage({ params }: Props) {
  const job = getJobById(params.id);
  if (!job) notFound();

  const related = getRelatedJobs(job);
  const salaryFormatted = `$${(job.salary.min / 1000).toFixed(0)}K – $${(job.salary.max / 1000).toFixed(0)}K / yr`;
  const accentColor = INDUSTRY_COLORS[job.industry] ?? '#185FA5';
  const postedDate = new Date(job.postedAt).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/jobs" className={styles.backLink}>
            <ChevronLeft size={16} />
            Back to Jobs
          </Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span>{job.title}</span>
        </nav>

        <div className={styles.layout}>
          {/* Main Content */}
          <article className={styles.main}>
            {/* Job Header */}
            <div className={styles.jobHeader}>
              <div className={styles.headerTop}>
                <div className={styles.avatar} style={{ background: accentColor }}>
                  {job.companyInitials}
                </div>
                <div className={styles.headerMeta}>
                  <div className={styles.badges}>
                    {job.urgency === 'urgent' && (
                      <span className={styles.urgentBadge}>
                        <Zap size={12} /> Urgently Hiring
                      </span>
                    )}
                    {job.remote && (
                      <span className={styles.remoteBadge}>
                        <Wifi size={12} /> Remote
                      </span>
                    )}
                  </div>
                  <h1 className={styles.jobTitle}>{job.title}</h1>
                  <div className={styles.companyRow}>
                    <Building2 size={16} />
                    <span className={styles.company}>{job.company}</span>
                    <span className={styles.metaDot}>·</span>
                    <MapPin size={14} />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              <div className={styles.metaGrid}>
                <div className={styles.metaItem}>
                  <DollarSign size={16} className={styles.metaIcon} />
                  <div>
                    <p className={styles.metaLabel}>Salary Range</p>
                    <p className={styles.metaValue}>{salaryFormatted}</p>
                  </div>
                </div>
                <div className={styles.metaItem}>
                  <Clock size={16} className={styles.metaIcon} />
                  <div>
                    <p className={styles.metaLabel}>Employment Type</p>
                    <p className={styles.metaValue}>{TYPE_LABELS[job.type]}</p>
                  </div>
                </div>
                <div className={styles.metaItem}>
                  <Building2 size={16} className={styles.metaIcon} />
                  <div>
                    <p className={styles.metaLabel}>Industry</p>
                    <p className={styles.metaValue}>{job.industry}</p>
                  </div>
                </div>
                <div className={styles.metaItem}>
                  <Calendar size={16} className={styles.metaIcon} />
                  <div>
                    <p className={styles.metaLabel}>Date Posted</p>
                    <p className={styles.metaValue}>{postedDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About the Role</h2>
              <div className={styles.description}>
                {job.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Requirements */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Requirements</h2>
              <ul className={styles.list}>
                {job.requirements.map((req) => (
                  <li key={req}>
                    <CheckCircle2 size={16} className={styles.checkIcon} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Benefits */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>What You Get</h2>
              <ul className={styles.list}>
                {job.benefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckCircle2 size={16} className={styles.checkIconGreen} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.applyCard}>
              <div className={styles.applyCompany}>
                <div className={styles.applyAvatar} style={{ background: accentColor }}>
                  {job.companyInitials}
                </div>
                <div>
                  <p className={styles.applyTitle}>{job.title}</p>
                  <p className={styles.applyCompanyName}>{job.company}</p>
                </div>
              </div>
              <div className={styles.applySalary}>{salaryFormatted}</div>
              <Button href={`/jobs`} variant="primary" size="lg" fullWidth>
                Apply Now
              </Button>
              <Button href={`/jobs`} variant="outline" size="md" fullWidth>
                Save Job
              </Button>
              <p className={styles.applyNote}>
                By applying you agree to share your profile with {job.company} via TalentBridge.
              </p>
            </div>

            <div className={styles.shareCard}>
              <p className={styles.shareTitle}>Share this job</p>
              <div className={styles.shareLinks}>
                <a href="#" className={styles.shareLink}>LinkedIn</a>
                <a href="#" className={styles.shareLink}>Twitter</a>
                <a href="#" className={styles.shareLink}>Copy Link</a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Jobs */}
        {related.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>Similar Opportunities</h2>
            <div className={styles.relatedGrid}>
              {related.map((rj) => (
                <JobCard key={rj.id} job={rj} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

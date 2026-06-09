import Link from 'next/link';
import { Briefcase, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import styles from './Footer.module.scss';

const footerLinks = {
  jobSeekers: [
    { label: 'Browse Jobs', href: '/jobs' },
    { label: 'Upload Resume', href: '/jobs' },
    { label: 'Career Resources', href: '/jobs' },
    { label: 'Salary Guide', href: '/jobs' },
  ],
  employers: [
    { label: 'Post a Job', href: '/jobs' },
    { label: 'Find Talent', href: '/jobs' },
    { label: 'Staffing Solutions', href: '/jobs' },
    { label: 'Request Quote', href: '/jobs' },
  ],
  company: [
    { label: 'About Us', href: '/jobs' },
    { label: 'Industries', href: '/#industries' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Contact Us', href: '/jobs' },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <Briefcase size={18} />
              </div>
              <span>TalentBridge</span>
            </Link>
            <p className={styles.tagline}>
              Connecting exceptional talent with forward-thinking employers since 2012.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
                <Linkedin size={18} />
              </a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className={styles.linksGroup}>
            <h3>Job Seekers</h3>
            <ul>
              {footerLinks.jobSeekers.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h3>Employers</h3>
            <ul>
              {footerLinks.employers.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h3>Company</h3>
            <ul>
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contact}>
            <h3>Contact Us</h3>
            <ul>
              <li>
                <Mail size={15} />
                <a href="mailto:hello@talentbridge.com">hello@talentbridge.com</a>
              </li>
              <li>
                <Phone size={15} />
                <a href="tel:+18005551234">+1 (800) 555-1234</a>
              </li>
              <li>
                <MapPin size={15} />
                <span>
                  123 Business Ave, Suite 400
                  <br />
                  New York, NY 10001
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 TalentBridge Staffing. All rights reserved.</p>
          <div className={styles.legal}>
            <Link href="/jobs">Privacy Policy</Link>
            <Link href="/jobs">Terms of Service</Link>
            <Link href="/jobs">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, ArrowRight, DollarSign } from 'lucide-react';
import styles from './Hero.module.scss';

const POPULAR = ['Software Engineer', 'Registered Nurse', 'Financial Analyst', 'Sales Manager'];

export default function Hero() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (location) params.set('location', location);
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  }

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Top-Rated Staffing Agency · 14 Years of Excellence
          </div>

          <h1 className={styles.headline}>
            Find Work That{' '}
            <span className={styles.highlight}>Actually Works</span>
            {' '}For You
          </h1>

          <p className={styles.subline}>
            Connect with 500+ top employers across Technology, Healthcare, Finance, and more.
            Our recruiters work for you — not the other way around.
          </p>

          <form className={styles.searchBar} onSubmit={handleSubmit}>
            <div className={styles.searchField}>
              <Search size={18} className={styles.fieldIcon} />
              <input
                type="text"
                placeholder="Job title, keyword, or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search jobs"
              />
            </div>
            <div className={styles.locationField}>
              <MapPin size={18} className={styles.fieldIcon} />
              <input
                type="text"
                placeholder="City, state, or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Location"
              />
            </div>
            <button type="submit" className={styles.searchBtn}>
              <Search size={18} />
              <span>Search Jobs</span>
            </button>
          </form>

          <div className={styles.popular}>
            <span>Popular:</span>
            {POPULAR.map((term) => (
              <button
                key={term}
                className={styles.popularTag}
                onClick={() => router.push(`/jobs?search=${encodeURIComponent(term)}`)}
                type="button"
              >
                {term}
              </button>
            ))}
          </div>

          <div className={styles.trustStats}>
            <div className={styles.stat}>
              <strong>12,000+</strong>
              <span>Placements Made</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <strong>500+</strong>
              <span>Client Companies</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <strong>96%</strong>
              <span>Satisfaction Rate</span>
            </div>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={`${styles.floatCard} ${styles.cardOne}`}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar} style={{ background: '#185FA5' }}>TN</div>
              <div>
                <p className={styles.cardTitle}>Senior Full Stack Engineer</p>
                <p className={styles.cardMeta}>TechNova Systems · Remote</p>
              </div>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.cardSalary}>
                <DollarSign size={12} />$130K – $170K
              </span>
              <span className={styles.badge}>Full Time</span>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.cardTwo}`}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar} style={{ background: '#1D9E75' }}>MH</div>
              <div>
                <p className={styles.cardTitle}>Registered Nurse – ICU</p>
                <p className={styles.cardMeta}>Meridian Health · Chicago, IL</p>
              </div>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.cardSalary}>
                <DollarSign size={12} />$75K – $98K
              </span>
              <span className={`${styles.badge} ${styles.badgeGreen}`}>Temp-to-Hire</span>
            </div>
          </div>

          <div className={styles.matchCard}>
            <div className={styles.matchDot} />
            <div>
              <p className={styles.matchTitle}>New Match Found</p>
              <p className={styles.matchSub}>3 roles match your profile</p>
            </div>
            <ArrowRight size={16} className={styles.matchArrow} />
          </div>
        </div>
      </div>

      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

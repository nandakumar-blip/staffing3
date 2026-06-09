'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Briefcase } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './Navbar.module.scss';

const NAV_LINKS = [
  { label: 'Find Jobs', href: '/jobs' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Briefcase size={18} />
          </div>
          <span className={styles.logoText}>TalentBridge</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.desktopCta}>
          <Button href="/jobs" variant="outline" size="sm">
            Browse Jobs
          </Button>
          <Button href="/jobs" variant="primary" size="sm">
            Hire Talent
          </Button>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          <nav>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.mobileLink}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className={styles.mobileCta}>
            <Button href="/jobs" variant="outline" size="md" fullWidth>
              Browse Jobs
            </Button>
            <Button href="/jobs" variant="primary" size="md" fullWidth>
              Hire Talent
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

import Link from 'next/link';
import { Code2, Heart, TrendingUp, Megaphone, Settings2, Users, ArrowRight } from 'lucide-react';
import styles from './Industries.module.scss';

const INDUSTRIES = [
  { name: 'Technology',  Icon: Code2,       color: '#185FA5', bg: '#E6F1FB', jobs: 142 },
  { name: 'Healthcare',  Icon: Heart,       color: '#1D9E75', bg: '#E1F5EE', jobs: 89  },
  { name: 'Finance',     Icon: TrendingUp,  color: '#534AB7', bg: 'rgba(83,74,183,0.1)', jobs: 67 },
  { name: 'Marketing',   Icon: Megaphone,   color: '#b7891a', bg: 'rgba(214,158,46,0.12)', jobs: 54 },
  { name: 'Operations',  Icon: Settings2,   color: '#4b5563', bg: 'rgba(75,85,99,0.1)', jobs: 78 },
  { name: 'Sales',       Icon: Users,       color: '#dc2626', bg: 'rgba(239,68,68,0.1)', jobs: 93 },
];

export default function Industries() {
  return (
    <section className={styles.section} id="industries">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Specializations</p>
          <h2 className={styles.title}>Industries We Serve</h2>
          <p className={styles.subtitle}>
            Deep networks and dedicated recruiters across every sector we cover.
          </p>
        </div>

        <div className={styles.grid}>
          {INDUSTRIES.map(({ name, Icon, color, bg, jobs }) => (
            <Link
              key={name}
              href={`/jobs?industry=${encodeURIComponent(name)}`}
              className={styles.card}
            >
              <div className={styles.iconWrap} style={{ background: bg }}>
                <Icon size={28} style={{ color }} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.count}>{jobs} open roles</p>
              </div>
              <ArrowRight size={18} className={styles.arrow} style={{ color }} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

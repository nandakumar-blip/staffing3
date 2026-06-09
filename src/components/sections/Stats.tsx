'use client';

import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { animate } from 'framer-motion';
import styles from './Stats.module.scss';

const STATS = [
  { value: 12000, suffix: '+', prefix: '', label: 'Placements Made', description: 'Successful hires across all industries' },
  { value: 500,   suffix: '+', prefix: '', label: 'Client Companies', description: 'From startups to Fortune 500' },
  { value: 14,    suffix: '+', prefix: '', label: 'Years in Business', description: 'Trusted expertise since 2012' },
  { value: 96,    suffix: '%', prefix: '', label: 'Satisfaction Rate', description: 'Clients and candidates who come back' },
];

function Counter({ to, suffix, prefix }: { to: number; suffix: string; prefix: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView || !nodeRef.current) return;
    const node = nodeRef.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate(value) {
        node.textContent = `${prefix}${Math.round(value).toLocaleString()}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [isInView, to, suffix, prefix]);

  return (
    <span ref={nodeRef}>
      {prefix}0{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.item}>
              <div className={styles.value}>
                <Counter to={s.value} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <p className={styles.label}>{s.label}</p>
              <p className={styles.description}>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

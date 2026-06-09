'use client';

import { RotateCcw } from 'lucide-react';
import { FilterState, FilterAction } from '@/types';
import { INDUSTRIES, JOB_TYPES } from '@/data/jobs';
import styles from './JobFilters.module.scss';

interface Props {
  state: FilterState;
  dispatch: React.Dispatch<FilterAction>;
  totalResults: number;
}

export default function JobFilters({ state, dispatch, totalResults }: Props) {
  const hasFilters =
    state.search ||
    state.location ||
    state.types.length > 0 ||
    state.industries.length > 0 ||
    state.remoteOnly ||
    state.salaryMin > 0 ||
    state.salaryMax < 200000;

  return (
    <aside className={styles.aside}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Filters</h2>
        {hasFilters && (
          <button
            className={styles.resetBtn}
            onClick={() => dispatch({ type: 'RESET' })}
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </div>

      <p className={styles.results}>
        <strong>{totalResults}</strong> {totalResults === 1 ? 'job' : 'jobs'} found
      </p>

      {/* Search */}
      <div className={styles.group}>
        <label className={styles.groupLabel}>Keywords</label>
        <input
          type="text"
          className={styles.input}
          placeholder="Title, company, skill..."
          value={state.search}
          onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        />
      </div>

      {/* Location */}
      <div className={styles.group}>
        <label className={styles.groupLabel}>Location</label>
        <input
          type="text"
          className={styles.input}
          placeholder="City, state, or Remote"
          value={state.location}
          onChange={(e) => dispatch({ type: 'SET_LOCATION', payload: e.target.value })}
        />
      </div>

      {/* Remote Toggle */}
      <div className={styles.group}>
        <label className={styles.toggleRow}>
          <span className={styles.groupLabel} style={{ margin: 0 }}>Remote Only</span>
          <button
            role="switch"
            aria-checked={state.remoteOnly}
            className={`${styles.toggle} ${state.remoteOnly ? styles.toggleOn : ''}`}
            onClick={() => dispatch({ type: 'TOGGLE_REMOTE' })}
          >
            <span className={styles.toggleThumb} />
          </button>
        </label>
      </div>

      {/* Job Type */}
      <div className={styles.group}>
        <label className={styles.groupLabel}>Job Type</label>
        <div className={styles.checkList}>
          {JOB_TYPES.map((t) => (
            <label key={t.value} className={styles.checkRow}>
              <input
                type="checkbox"
                checked={state.types.includes(t.value)}
                onChange={() => dispatch({ type: 'TOGGLE_TYPE', payload: t.value })}
              />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Industry */}
      <div className={styles.group}>
        <label className={styles.groupLabel}>Industry</label>
        <div className={styles.checkList}>
          {INDUSTRIES.map((ind) => (
            <label key={ind} className={styles.checkRow}>
              <input
                type="checkbox"
                checked={state.industries.includes(ind)}
                onChange={() => dispatch({ type: 'TOGGLE_INDUSTRY', payload: ind })}
              />
              <span>{ind}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div className={styles.group}>
        <label className={styles.groupLabel}>Salary Range</label>
        <div className={styles.salaryRow}>
          <div className={styles.salaryField}>
            <span>$</span>
            <input
              type="number"
              min={0}
              max={200000}
              step={5000}
              value={state.salaryMin}
              onChange={(e) =>
                dispatch({ type: 'SET_SALARY_MIN', payload: Number(e.target.value) })
              }
              aria-label="Minimum salary"
            />
          </div>
          <span className={styles.salarySep}>–</span>
          <div className={styles.salaryField}>
            <span>$</span>
            <input
              type="number"
              min={0}
              max={250000}
              step={5000}
              value={state.salaryMax === 200000 ? '' : state.salaryMax}
              placeholder="Any"
              onChange={(e) =>
                dispatch({
                  type: 'SET_SALARY_MAX',
                  payload: e.target.value ? Number(e.target.value) : 200000,
                })
              }
              aria-label="Maximum salary"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

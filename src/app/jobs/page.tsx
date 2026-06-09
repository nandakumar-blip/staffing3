'use client';

import { useReducer, useMemo, useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { FilterState, FilterAction } from '@/types';
import JobCard from '@/components/jobs/JobCard';
import JobFilters from '@/components/jobs/JobFilters';
import styles from './page.module.scss';

const INITIAL_STATE: FilterState = {
  search: '',
  location: '',
  types: [],
  industries: [],
  salaryMin: 0,
  salaryMax: 200000,
  remoteOnly: false,
};

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'SET_SEARCH':   return { ...state, search: action.payload };
    case 'SET_LOCATION': return { ...state, location: action.payload };
    case 'TOGGLE_TYPE':
      return {
        ...state,
        types: state.types.includes(action.payload)
          ? state.types.filter((t) => t !== action.payload)
          : [...state.types, action.payload],
      };
    case 'TOGGLE_INDUSTRY':
      return {
        ...state,
        industries: state.industries.includes(action.payload)
          ? state.industries.filter((i) => i !== action.payload)
          : [...state.industries, action.payload],
      };
    case 'SET_SALARY_MIN':  return { ...state, salaryMin: action.payload };
    case 'SET_SALARY_MAX':  return { ...state, salaryMax: action.payload };
    case 'TOGGLE_REMOTE':   return { ...state, remoteOnly: !state.remoteOnly };
    case 'RESET':           return INITIAL_STATE;
    default:                return state;
  }
}

function applyFilters(state: FilterState) {
  const q = state.search.toLowerCase();
  const loc = state.location.toLowerCase();
  return jobs.filter((job) => {
    if (q && !job.title.toLowerCase().includes(q) && !job.company.toLowerCase().includes(q) && !job.industry.toLowerCase().includes(q)) return false;
    if (loc && !job.location.toLowerCase().includes(loc)) return false;
    if (state.types.length > 0 && !state.types.includes(job.type)) return false;
    if (state.industries.length > 0 && !state.industries.includes(job.industry)) return false;
    if (job.salary.min < state.salaryMin) return false;
    if (state.salaryMax < 200000 && job.salary.max > state.salaryMax) return false;
    if (state.remoteOnly && !job.remote) return false;
    return true;
  });
}

function JobsContent() {
  const searchParams = useSearchParams();
  const [state, dispatch] = useReducer(filterReducer, INITIAL_STATE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get('search') || '';
    const loc = searchParams.get('location') || '';
    const industry = searchParams.get('industry') || '';
    if (q)        dispatch({ type: 'SET_SEARCH', payload: q });
    if (loc)      dispatch({ type: 'SET_LOCATION', payload: loc });
    if (industry) dispatch({ type: 'TOGGLE_INDUSTRY', payload: industry });
  }, []);

  const filtered = useMemo(() => applyFilters(state), [state]);

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.headerInner}>
            <div>
              <h1 className={styles.pageTitle}>Browse Open Positions</h1>
              <p className={styles.pageSubtitle}>
                {filtered.length} roles across Technology, Healthcare, Finance, and more.
              </p>
            </div>
            <button
              className={styles.mobileFilterBtn}
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Desktop Sidebar */}
          <div className={styles.sidebar}>
            <JobFilters state={state} dispatch={dispatch} totalResults={filtered.length} />
          </div>

          {/* Jobs Grid */}
          <div className={styles.main}>
            {filtered.length > 0 ? (
              <div className={styles.grid}>
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <Search size={48} className={styles.emptyIcon} />
                <h3>No jobs match your filters</h3>
                <p>Try adjusting your search criteria or resetting the filters.</p>
                <button
                  className={styles.resetLink}
                  onClick={() => dispatch({ type: 'RESET' })}
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filtersOpen && (
        <div className={styles.drawerOverlay} onClick={() => setFiltersOpen(false)}>
          <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <span>Filters</span>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X size={20} />
              </button>
            </div>
            <div className={styles.drawerBody}>
              <JobFilters state={state} dispatch={dispatch} totalResults={filtered.length} />
            </div>
            <div className={styles.drawerFooter}>
              <button
                className={styles.applyBtn}
                onClick={() => setFiltersOpen(false)}
              >
                View {filtered.length} Jobs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: '72px' }} />}>
      <JobsContent />
    </Suspense>
  );
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  type: 'full-time' | 'contract' | 'temp' | 'temp-to-hire';
  salary: { min: number; max: number; currency: string };
  industry: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  remote: boolean;
  featured: boolean;
  urgency?: 'urgent' | 'normal';
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  initials: string;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FilterState {
  search: string;
  location: string;
  types: string[];
  industries: string[];
  salaryMin: number;
  salaryMax: number;
  remoteOnly: boolean;
}

export type FilterAction =
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_LOCATION'; payload: string }
  | { type: 'TOGGLE_TYPE'; payload: string }
  | { type: 'TOGGLE_INDUSTRY'; payload: string }
  | { type: 'SET_SALARY_MIN'; payload: number }
  | { type: 'SET_SALARY_MAX'; payload: number }
  | { type: 'TOGGLE_REMOTE' }
  | { type: 'RESET' };

export interface Step {
  number: number;
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  prefix?: string;
}

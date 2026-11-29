import { SEED_STATE } from '../data/seedData';
import { AppState } from '../types/research';

const STORAGE_KEY = 'researchconnect_v1_state';

/**
 * Persistence abstraction.
 * Runs cleanly against localStorage in Demo Mode when VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
 * are not configured, and keeps the data contract ready for a Supabase backend swap.
 */
export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  );
};

export function loadAppState(): AppState {
  if (typeof window === 'undefined') {
    return SEED_STATE;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return SEED_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...SEED_STATE,
      ...parsed,
      studentProfile: {
        ...SEED_STATE.studentProfile,
        ...(parsed.studentProfile || {}),
      },
      researcherProfile: {
        ...SEED_STATE.researcherProfile,
        ...(parsed.researcherProfile || {}),
      },
      opportunities: Array.isArray(parsed.opportunities) && parsed.opportunities.length > 0
        ? parsed.opportunities
        : SEED_STATE.opportunities,
      applications: Array.isArray(parsed.applications)
        ? parsed.applications
        : SEED_STATE.applications,
      surveys: Array.isArray(parsed.surveys) && parsed.surveys.length > 0
        ? parsed.surveys
        : SEED_STATE.surveys,
      completedSurveyIds: Array.isArray(parsed.completedSurveyIds)
        ? parsed.completedSurveyIds
        : [],
    };
  } catch {
    return SEED_STATE;
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetAppState(): AppState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return SEED_STATE;
}

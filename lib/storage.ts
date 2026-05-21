import { initialCurriculos } from './mockData';
import type { Curriculo } from '../types/curriculo';

const STORAGE_KEY = 'sistema-curriculos-data';

export function getSavedCurriculos(): Curriculo[] {
  if (typeof window === 'undefined') {
    return initialCurriculos;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
      return initialCurriculos;
    }
    return JSON.parse(stored) as Curriculo[];
  } catch (error) {
    return initialCurriculos;
  }
}

export function saveCurriculos(curriculos: Curriculo[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
}

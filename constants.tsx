
import { Category } from './types';

export const CATEGORY_LABELS: Record<Category, string> = {
  [Category.ARMY]: 'צבא',
  [Category.WORK]: 'עבודה',
  [Category.HOME_WORK]: 'עבודה מהבית',
  [Category.TRAINING]: 'אימון',
  [Category.SLEEP]: 'שינה',
  [Category.RELATIONSHIP]: 'זוגיות',
  [Category.FREE_TIME]: 'זמן פנוי',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.ARMY]: 'bg-slate-100 border-slate-200 text-slate-600',
  [Category.WORK]: 'bg-emerald-50 border-emerald-100 text-emerald-700',
  [Category.HOME_WORK]: 'bg-blue-50 border-blue-100 text-blue-700',
  [Category.TRAINING]: 'bg-orange-50 border-orange-100 text-orange-700',
  [Category.SLEEP]: 'bg-indigo-50 border-indigo-100 text-indigo-700',
  [Category.RELATIONSHIP]: 'bg-rose-50 border-rose-100 text-rose-700',
  [Category.FREE_TIME]: 'bg-gray-50 border-gray-100 text-gray-500',
};

export const DAY_NAMES_HEB = ['שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת', 'ראשון'];

export const JOBS_LIST = [
  { id: 'job-1', name: 'משלוחים', rate: 45, type: 'Shift' },
  { id: 'job-2', name: 'תכנות פרילאנס', rate: 120, type: 'Remote' },
  { id: 'job-3', name: 'שיעורים פרטיים', rate: 75, type: 'Task' },
];

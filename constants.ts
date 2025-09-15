
import { Category } from './types';

export const CATEGORIES: Category[] = [
  Category.Personal,
  Category.Work,
  Category.Family,
  Category.Errands,
];

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.Personal]: 'bg-green-500',
  [Category.Work]: 'bg-blue-500',
  [Category.Family]: 'bg-purple-500',
  [Category.Errands]: 'bg-yellow-500',
};

export const CATEGORY_TEXT_COLORS: Record<Category, string> = {
    [Category.Personal]: 'text-green-500',
    [Category.Work]: 'text-blue-500',
    [Category.Family]: 'text-purple-500',
    [Category.Errands]: 'text-yellow-500',
};

export const FREE_PLAN_TASK_LIMIT = 5;

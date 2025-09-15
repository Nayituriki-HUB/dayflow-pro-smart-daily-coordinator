
export enum Category {
  Personal = 'Personal',
  Work = 'Work',
  Family = 'Family',
  Errands = 'Errands',
}

export interface Task {
  id: string;
  title: string;
  category: Category;
  time: string;
  completed: boolean;
  location?: string;
}

export enum View {
  Tasks = 'Tasks',
  Calendar = 'Calendar',
  Analytics = 'Analytics',
}
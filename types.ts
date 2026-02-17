
export enum Category {
  ARMY = 'Army',
  WORK = 'Work',
  HOME_WORK = 'Home Work',
  TRAINING = 'Training',
  SLEEP = 'Sleep',
  RELATIONSHIP = 'Relationship',
  FREE_TIME = 'Free Time'
}

export enum EnergyLevel {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3
}

export interface Task {
  id: string;
  title: string;
  category: Category;
  startTime: string; // ISO string for date + time or HH:mm? Better use full ISO for multi-day support.
  durationHours: number;
  energyLevel: EnergyLevel;
  isFixed?: boolean;
  jobId?: string;
  incomePerSlot?: number;
  notes?: string;
}

export interface Job {
  id: string;
  name: string;
  rate: number;
  type: 'Shift' | 'Task' | 'Remote';
}

export interface UserSettings {
  armyStart: string; // "08:00"
  armyEnd: string; // "18:00"
  sleepGoal: number; // hours
  partnerWeekend: boolean;
  hourlyRates: Record<string, number>;
}

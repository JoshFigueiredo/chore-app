import { User } from './user.types';

export type ChorePriority = 'low' | 'medium' | 'high';
export type ChoreStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type RecurrenceFrequency = 'daily' | 'weekly' | 'monthly';

export interface RecurrencePattern {
  id: string;
  choreId: string;
  frequency: RecurrenceFrequency;
  interval: number;
  daysOfWeek: number[]; // 0-6 where 0=Sunday
  dayOfMonth: number | null; // 1-31
  endDate: Date | null;
  endAfterOccurrences: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChoreAssignment {
  id: string;
  choreId: string;
  userId: string;
  user?: User;
  assignedAt: Date;
}

export interface ChoreCompletion {
  id: string;
  choreId: string;
  completedBy: string;
  user?: User;
  completedAt: Date;
  notes: string | null;
}

export interface Chore {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  dueTime: string | null;
  priority: ChorePriority;
  status: ChoreStatus;
  createdById: string;
  teamId: string | null;
  isRecurring: boolean;
  parentChoreId: string | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: User;
  assignments?: ChoreAssignment[];
  completions?: ChoreCompletion[];
  recurrencePattern?: RecurrencePattern;
}

export interface CreateChoreDto {
  title: string;
  description?: string;
  dueDate?: Date | string;
  dueTime?: string;
  priority?: ChorePriority;
  teamId?: string;
  assignedTo?: string[]; // User IDs
  isRecurring?: boolean;
  recurrencePattern?: CreateRecurrencePatternDto;
}

export interface CreateRecurrencePatternDto {
  frequency: RecurrenceFrequency;
  interval?: number;
  daysOfWeek?: number[];
  dayOfMonth?: number;
  endDate?: Date | string;
  endAfterOccurrences?: number;
}

export interface UpdateChoreDto {
  title?: string;
  description?: string;
  dueDate?: Date | string | null;
  dueTime?: string | null;
  priority?: ChorePriority;
  status?: ChoreStatus;
  teamId?: string | null;
}

export interface CompleteChoreDto {
  notes?: string;
}

export interface ChoreFilters {
  startDate?: string;
  endDate?: string;
  status?: ChoreStatus;
  assignedTo?: string;
  teamId?: string;
  isRecurring?: boolean;
}

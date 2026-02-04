import { Chore } from './chore.types';

export type NotificationType =
  | 'chore_due_soon'
  | 'chore_overdue'
  | 'chore_assigned'
  | 'chore_completed';

export interface Notification {
  id: string;
  userId: string;
  choreId: string | null;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  chore?: Chore;
}

export interface CreateNotificationDto {
  userId: string;
  choreId?: string;
  type: NotificationType;
  title: string;
  message: string;
}

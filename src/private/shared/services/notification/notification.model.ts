export type NotificationType = 'web' | 'mobile' | 'sms' | 'email' | 'whatsapp';
export type NotificationStatus = 'sent' | 'failed' | 'pending' | 'received';

export interface NotificationEntity {
  id: number;
  documentId: string;
  title: string | null;
  message: string | null;
  model: string | null;
  type: NotificationType;
  statuses: NotificationStatus | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface NotificationsApiResponse {
  data: NotificationEntity[];
}

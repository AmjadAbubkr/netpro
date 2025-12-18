
export enum SubscriptionStatus {
  ACTIVE = 'نشط',
  EXPIRED = 'منتهي',
  SUSPENDED = 'موقوف'
}

export enum SubscriptionType {
  HOME = 'منزلي',
  BUSINESS = 'تجاري',
  PREMIUM = 'مميز'
}

export interface Subscriber {
  id: string;
  name: string;
  phone: string;
  address: string;
  type: SubscriptionType;
  speed: string;
  startDate: string;
  durationMonths: number;
  status: SubscriptionStatus;
  notes: string;
  expiryDate: string;
}

export interface DashboardStats {
  totalSubscribers: number;
  activeSubscribers: number;
  expiredSubscribers: number;
  newThisMonth: number;
}

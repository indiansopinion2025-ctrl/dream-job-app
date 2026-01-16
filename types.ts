
export interface Course {
  id: string;
  title: string;
  instructor: string;
  price: number;
  oldPrice?: number;
  rating: number;
  thumbnail: string;
  isFree: boolean;
  category: string;
  isPurchased?: boolean;
}

export interface EBook {
  id: string;
  title: string;
  type: 'paid' | 'free';
  price?: number;
  thumbnail: string;
  pdfUrl: string;
  isPurchased?: boolean;
}

export interface GridItem {
  id: string;
  label: string;
  icon: string;
  color: string;
  route: string;
}

export enum AppSection {
  HOME = 'home',
  COURSES = 'courses',
  BOOKS = 'books',
  HELP = 'help',
  MY_COURSES = 'my_courses',
  PROFILE = 'profile',
  NOTIFICATIONS = 'notifications',
  ADMIN = 'admin'
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: 'class' | 'course' | 'test' | 'info';
  isRead: boolean;
}

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'wallet';

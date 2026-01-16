
import React from 'react';
import { 
  BookOpen, 
  PlayCircle, 
  FileText, 
  HelpCircle, 
  User, 
  ShoppingBag, 
  Clock, 
  Award, 
  History, 
  GraduationCap,
  ClipboardList
} from 'lucide-react';
import { GridItem, Course, EBook } from './types';

export const GRID_ITEMS: GridItem[] = [
  { id: '1', label: 'Paid Classes', icon: 'ShoppingBag', color: 'text-blue-600', route: 'paid-classes' },
  { id: '2', label: 'Free Courses', icon: 'PlayCircle', color: 'text-green-600', route: 'free-courses' },
  { id: '3', label: 'Test Series', icon: 'ClipboardList', color: 'text-orange-600', route: 'test-series' },
  { id: '4', label: 'PDF Notes', icon: 'FileText', color: 'text-red-600', route: 'pdf-notes' },
  { id: '5', label: 'Books', icon: 'BookOpen', color: 'text-purple-600', route: 'books' },
  { id: '6', label: 'Syllabus', icon: 'GraduationCap', color: 'text-cyan-600', route: 'syllabus' },
  { id: '7', label: 'Timetable', icon: 'Clock', color: 'text-yellow-600', route: 'timetable' },
  { id: '8', label: 'Previous Year', icon: 'History', color: 'text-indigo-600', route: 'previous-year' },
  { id: '9', label: 'My Progress', icon: 'Award', color: 'text-emerald-600', route: 'progress' },
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Complete Mathematics for SSC CGL',
    instructor: 'Balram Sir',
    price: 999,
    oldPrice: 2499,
    rating: 4.8,
    thumbnail: 'https://picsum.photos/seed/maths/400/225',
    isFree: false,
    category: 'SSC'
  },
  {
    id: 'c2',
    title: 'Advanced Reasoning Mastery',
    instructor: 'Balram Sir',
    price: 499,
    oldPrice: 1299,
    rating: 4.9,
    thumbnail: 'https://picsum.photos/seed/reasoning/400/225',
    isFree: false,
    category: 'Bank'
  },
  {
    id: 'c3',
    title: 'Daily Current Affairs - Live',
    instructor: 'Balram Sir',
    price: 0,
    rating: 4.7,
    thumbnail: 'https://picsum.photos/seed/current/400/225',
    isFree: true,
    category: 'All'
  }
];

export const EBOOKS: EBook[] = [
  {
    id: 'b1',
    title: 'Maths Formula Cheat Sheet',
    type: 'free',
    thumbnail: 'https://picsum.photos/seed/book1/300/400',
    pdfUrl: '#'
  },
  {
    id: 'b2',
    title: '5000+ GK Questions Bank',
    type: 'paid',
    price: 49,
    thumbnail: 'https://picsum.photos/seed/book2/300/400',
    pdfUrl: '#'
  }
];

export const BANNERS = [
  { id: 1, image: 'https://picsum.photos/seed/banner1/800/400', title: 'New Course Launch' },
  { id: 2, image: 'https://picsum.photos/seed/banner2/800/400', title: 'Special Discount 70% Off' },
  { id: 3, image: 'https://picsum.photos/seed/banner3/800/400', title: 'Free Mock Test Sunday' }
];

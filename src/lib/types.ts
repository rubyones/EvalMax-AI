import type { LucideIcon } from 'lucide-react';

export type UserProfile = {
  name: string;
  email: string;
  avatarUrl: string;
  role: 'student' | 'teacher' | 'admin';
};

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

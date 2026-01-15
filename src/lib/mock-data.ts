import type { UserProfile } from '@/lib/types';

export const mockAdmin: UserProfile = {
  name: 'Dr. Evelyn Reed',
  email: 'e.reed@evalmax.edu',
  avatarUrl: 'https://i.pravatar.cc/150?u=admin',
  role: 'admin',
};

export const mockTeacher: UserProfile = {
  name: 'Mr. David Chen',
  email: 'd.chen@evalmax.edu',
  avatarUrl: 'https://i.pravatar.cc/150?u=teacher',
  role: 'teacher',
};

export const mockStudent: UserProfile = {
  name: 'Alicia Johnson',
  email: 'a.johnson@evalmax.edu',
  avatarUrl: 'https://i.pravatar.cc/150?u=student',
  role: 'student',
};

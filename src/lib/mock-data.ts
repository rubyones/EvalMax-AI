import type { UserProfile } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const mockAdmin: UserProfile = {
  name: 'Dr. Evelyn Reed',
  email: 'e.reed@evalmax.edu',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'admin-avatar')?.imageUrl || '',
  role: 'admin',
};

export const mockTeacher: UserProfile = {
  name: 'Mr. David Chen',
  email: 'd.chen@evalmax.edu',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'teacher-avatar')?.imageUrl || '',
  role: 'teacher',
};

export const mockStudent: UserProfile = {
  name: 'Alicia Johnson',
  email: 'a.johnson@evalmax.edu',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'student-avatar')?.imageUrl || '',
  role: 'student',
};

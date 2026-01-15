import { DashboardPage } from '@/components/dashboard-page';
import { mockTeacher } from '@/lib/mock-data';
import type { NavItem } from '@/lib/types';
import {
  LayoutDashboard,
  BarChart,
  MessageSquare,
  Settings,
} from 'lucide-react';

const teacherNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/teacher', icon: LayoutDashboard },
  { label: 'Results', href: '#', icon: BarChart },
  { label: 'Comments', href: '/teacher/comments', icon: MessageSquare },
  { label: 'Settings', href: '#', icon: Settings },
];

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardPage user={mockTeacher} navItems={teacherNavItems} title="Teacher Portal">
      {children}
    </DashboardPage>
  );
}

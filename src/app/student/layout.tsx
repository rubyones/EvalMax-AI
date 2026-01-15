import { DashboardPage } from '@/components/dashboard-page';
import { mockStudent } from '@/lib/mock-data';
import type { NavItem } from '@/lib/types';
import {
  LayoutDashboard,
  PencilRuler,
  Settings,
} from 'lucide-react';

const studentNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/student', icon: LayoutDashboard },
  { label: 'Evaluations', href: '#', icon: PencilRuler },
  { label: 'Settings', href: '#', icon: Settings },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardPage user={mockStudent} navItems={studentNavItems} title="Student Portal">
      {children}
    </DashboardPage>
  );
}

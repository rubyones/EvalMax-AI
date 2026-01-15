import { DashboardPage } from '@/components/dashboard-page';
import { mockAdmin } from '@/lib/mock-data';
import type { NavItem } from '@/lib/types';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  FileText,
  DatabaseZap,
  Settings,
} from 'lucide-react';

const adminNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Teachers', href: '/admin', icon: Users },
  { label: 'Students', href: '/admin', icon: GraduationCap },
  { label: 'Forms', href: '/admin', icon: FileText },
  { label: 'Sessions', href: '/admin', icon: DatabaseZap },
  { label: 'Settings', href: '/admin', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardPage user={mockAdmin} navItems={adminNavItems} title="Admin Dashboard">
      {children}
    </DashboardPage>
  );
}

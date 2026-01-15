'use client';
import { DashboardPage } from '@/components/dashboard-page';
import type { NavItem } from '@/lib/types';
import { LayoutDashboard, PencilRuler, Settings } from 'lucide-react';
import { useFirebase } from '@/firebase';

const studentNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/student', icon: LayoutDashboard },
  { label: 'Evaluations', href: '/student', icon: PencilRuler },
  { label: 'Settings', href: '/student/settings', icon: Settings },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useFirebase();

  if (isUserLoading) {
    return <div>Loading...</div>;
  }

  const userProfile = {
    name: user?.displayName || 'Student',
    email: user?.email || '',
    avatarUrl: user?.photoURL || '',
    role: 'student' as const,
  };

  return (
    <DashboardPage
      user={userProfile}
      navItems={studentNavItems}
      title="Student Portal"
    >
      {children}
    </DashboardPage>
  );
}

'use client';
import { DashboardPage } from '@/components/dashboard-page';
import type { NavItem, Student } from '@/lib/types';
import { LayoutDashboard, PencilRuler, Settings } from 'lucide-react';
import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import React from 'react';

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
  const { user, isUserLoading, firestore } = useFirebase();

  const studentRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'students', user.uid);
  }, [firestore, user]);

  const { data: student, isLoading: isStudentLoading } = useDoc<Student>(studentRef);

  if (isUserLoading || isStudentLoading) {
    return <div>Loading...</div>;
  }

  const userProfile = {
    name: student ? `${student.firstName} ${student.lastName}` : user?.displayName || 'Student',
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

    
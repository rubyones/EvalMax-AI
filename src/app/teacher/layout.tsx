'use client';
import { DashboardPage } from '@/components/dashboard-page';
import type { NavItem, Teacher } from '@/lib/types';
import {
  LayoutDashboard,
  BarChart,
  MessageSquare,
  Settings,
} from 'lucide-react';
import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import React from 'react';


const teacherNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/teacher', icon: LayoutDashboard },
  { label: 'Results', href: '/teacher', icon: BarChart },
  { label: 'Comments', href: '/teacher/comments', icon: MessageSquare },
  { label: 'Settings', href: '/teacher', icon: Settings },
];

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
   const { user, isUserLoading, firestore } = useFirebase();

   const teacherRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'teachers', user.uid);
  }, [firestore, user]);

  const { data: teacher, isLoading: isTeacherLoading } = useDoc<Teacher>(teacherRef);

  if (isUserLoading || isTeacherLoading) {
    return <div>Loading...</div>;
  }

  const userProfile = {
    name: teacher ? `${teacher.firstName} ${teacher.lastName}` : user?.displayName || 'Teacher',
    email: user?.email || '',
    avatarUrl: user?.photoURL || '',
    role: 'teacher' as const,
  };


  return (
    <DashboardPage user={userProfile} navItems={teacherNavItems} title="Teacher Portal">
      {children}
    </DashboardPage>
  );
}

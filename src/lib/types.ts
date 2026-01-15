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

export interface Student {
    id: string;
    studentId: string;
    firstName: string;
    lastName: string;
    email: string;
    course: string;
    yearLevel: number;
    section: string;
}

export interface Teacher {
    id: string;
    teacherID: string;
    firstName: string;
    lastName: string;
    email: string;
    department: string;
    subjects: string[];
}

export interface EvaluationForm {
    id: string;
    subject: string;
    description: string;
    questionIds: string[];
    teacherId: string;
    status: 'Active' | 'Archived';
    dueDate: string;
}

export interface Question {
    id: string;
    text: string;
    type: 'Likert' | 'YesNo' | 'ShortAnswer';
    category?: 'Teaching Effectiveness' | 'Communication' | 'Classroom Management' | 'Support' | 'Professionalism' | 'Comments';
}

export interface EvaluationSubmission {
    id: string;
    studentId: string;
    evaluationFormId: string;
    teacherId: string;
    submittedAt: string;
    ratings: {
        teachingEffectiveness?: number;
        communication?: number;
        classroomManagement?: number;
        support?: number;
        professionalism?: number;
    };
    comments?: string;
    sentiment?: 'Positive' | 'Neutral' | 'Negative';
}

    
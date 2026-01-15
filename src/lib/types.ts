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

export interface EvaluationForm {
    id: string;
    name: string;
    description: string;
    questionIds: string[];
}

export interface Question {
    id: string;
    text: string;
    type: 'likert' | 'yes-no' | 'short-answer' | 'multiple-choice';
    options?: string[];
}

export interface EvaluationSubmission {
    id: string;
    studentId: string;
    evaluationFormId: string;
    submissionDate: string;
    responses: string[];
    comments?: string;
}

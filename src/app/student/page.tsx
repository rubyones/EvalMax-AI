'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useCollection, useFirebase, useMemoFirebase, useDoc } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import React from 'react';
import { Teacher, EvaluationForm, EvaluationSubmission, Student } from '@/lib/types';
import { format } from 'date-fns';

export default function StudentDashboard() {
  const { user, firestore } = useFirebase();

  const studentRef = useMemoFirebase(() => {
      if(!firestore || !user) return null;
      return doc(firestore, 'students', user.uid);
  }, [firestore, user]);
  const { data: student } = useDoc<Student>(studentRef);

  const evaluationsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // For simplicity, we fetch all active forms. A real-world app might filter by student enrollment.
    return query(collection(firestore, 'evaluationForms'), where('status', '==', 'Active'));
  }, [firestore]);

  const submissionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'evaluationSubmissions'),
      where('studentId', '==', user.uid)
    );
  }, [firestore, user]);

  const teachersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'teachers');
  }, [firestore]);

  const { data: evaluations, isLoading: isLoadingEvaluations } =
    useCollection<EvaluationForm>(evaluationsQuery);
  const { data: submissions, isLoading: isLoadingSubmissions } =
    useCollection<EvaluationSubmission>(submissionsQuery);
  const { data: teachers, isLoading: isLoadingTeachers } = useCollection<Teacher>(teachersQuery);

  const teacherMap = useMemoFirebase(() => {
    if (!teachers) return {};
    return teachers.reduce((acc, teacher) => {
      acc[teacher.id] = `${teacher.firstName} ${teacher.lastName}`;
      return acc;
    }, {} as Record<string, string>);
  }, [teachers]);

  const mergedEvaluations = useMemoFirebase(() => {
    if (!evaluations) return [];
    return evaluations.map((ev) => {
      const submission = submissions?.find(
        (s) => s.evaluationFormId === ev.id
      );
      return {
        ...ev,
        status: submission ? 'Completed' : 'Not Completed',
        teacherName: teacherMap[ev.teacherId] || 'N/A',
        submittedOn: submission ? format(new Date(submission.submittedAt), 'yyyy-MM-dd') : null,
      };
    });
  }, [evaluations, submissions, teacherMap]);

  const pendingEvaluationsCount =
    mergedEvaluations?.filter((e) => e.status === 'Not Completed').length || 0;
  const completedEvaluationsCount =
    (mergedEvaluations?.length || 0) - pendingEvaluationsCount;

  const isLoading = isLoadingEvaluations || isLoadingSubmissions || isLoadingTeachers;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-6 space-y-6 lg:space-y-0">
      <div className="lg:col-span-2">
        <Card className="h-full hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Available Evaluations
            </CardTitle>
            <CardDescription>Midterm Evaluations - {new Date().getFullYear()}</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div>Loading evaluations...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Teacher</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mergedEvaluations?.map((ev) => (
                    <TableRow
                      key={ev.id}
                      className="group transition-colors hover:bg-muted/50"
                    >
                      <TableCell className="font-medium">{ev.subject}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {ev.teacherName}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            ev.status === 'Completed' ? 'default' : 'secondary'
                          }
                          className={`transition-colors ${
                            ev.status === 'Completed'
                              ? 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200/80'
                              : 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200/80'
                          }`}
                        >
                          {ev.status}
                        </Badge>
                      </TableCell>
                       <TableCell className="text-muted-foreground">
                        {ev.dueDate}
                      </TableCell>
                      <TableCell className="text-right">
                        {ev.status === 'Not Completed' && (
                          <Button
                            asChild
                            className="font-bold bg-accent text-accent-foreground shadow-md hover:bg-accent/90 transition-transform transform group-hover:scale-105"
                          >
                            <Link href={`/student/evaluations/${ev.id}`}>
                              Start <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card className="bg-gradient-to-br from-primary/90 to-primary text-primary-foreground shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">
              Welcome back, {student?.firstName || 'Student'}!
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Here's a summary of your evaluations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Card className="bg-card/20 text-card-foreground border-white/20 hover:bg-card/30 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Evaluations
                </CardTitle>
                <Star className="h-4 w-4 text-primary-foreground/80" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">
                  {pendingEvaluationsCount}
                </div>
                <p className="text-xs text-primary-foreground/80">
                  to be completed
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/20 text-card-foreground border-white/20 hover:bg-card/30 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Completed Evaluations
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-primary-foreground/80" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">
                  {completedEvaluationsCount}
                </div>
                <p className="text-xs text-primary-foreground/80">
                  already submitted
                </p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    
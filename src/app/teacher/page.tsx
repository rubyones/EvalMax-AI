'use client';
import { Badge } from '@/components/ui/badge';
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
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { EvaluationForm, EvaluationSubmission } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';
import { TrendingUp, Percent, Star, BookOpen } from 'lucide-react';
import React from 'react';

export default function TeacherDashboard() {
  const { user, firestore } = useFirebase();

  const teacherFormsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'evaluationForms'),
      where('teacherId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: evaluations, isLoading: isLoadingEvaluations } =
    useCollection<EvaluationForm>(teacherFormsQuery);

  const formIds = useMemoFirebase(() => evaluations?.map((ev) => ev.id) || [], [
    evaluations,
  ]);

  const submissionsQuery = useMemoFirebase(() => {
    if (!firestore || formIds.length === 0) return null;
    return query(
      collection(firestore, 'evaluationSubmissions'),
      where('evaluationFormId', 'in', formIds)
    );
  }, [firestore, formIds]);

  const { data: submissions, isLoading: isLoadingSubmissions } =
    useCollection<EvaluationSubmission>(submissionsQuery);

  const dashboardStats = useMemoFirebase(() => {
    if (!evaluations || !submissions)
      return {
        courses: 0,
        avgCompletion: 0,
        overallAvgScore: 0,
        submissionsPerForm: {},
      };

    const submissionsPerForm = submissions.reduce((acc, sub) => {
      acc[sub.evaluationFormId] = (acc[sub.evaluationFormId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalSubmissions = submissions.length;
    // Assuming 35 students per course for completion rate calculation
    const totalPossibleSubmissions = evaluations.length * 35;
    const avgCompletion =
      totalPossibleSubmissions > 0
        ? (totalSubmissions / totalPossibleSubmissions) * 100
        : 0;

    let totalScore = 0;
    let ratingCount = 0;
    submissions.forEach(sub => {
        if(sub.ratings) {
            const scores = Object.values(sub.ratings);
            scores.forEach(score => {
                totalScore += score;
                ratingCount++;
            })
        }
    });
    const overallAvgScore = ratingCount > 0 ? totalScore / ratingCount : 0;


    return {
      courses: evaluations.length,
      avgCompletion,
      overallAvgScore,
      submissionsPerForm,
    };
  }, [evaluations, submissions]);
  
  const isLoading = isLoadingEvaluations || isLoadingSubmissions;

  return (
    <div className="space-y-6">
       {isLoading ? <div>Loading dashboard...</div> : <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {dashboardStats.courses}
            </div>
            <p className="text-xs text-muted-foreground">in current semester</p>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Completion Rate
            </CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {dashboardStats.avgCompletion.toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              based on assigned courses
            </p>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Overall Avg. Score
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {dashboardStats.overallAvgScore.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">out of 5.0</p>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{submissions?.length || 0}</div>
            <p className="text-xs text-muted-foreground">This Semester</p>
          </CardContent>
        </Card>
      </div>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            My Evaluations
          </CardTitle>
          <CardDescription>
            Overview of your course evaluations for the current semester.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Submissions</TableHead>
                <TableHead>Avg. Score</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {evaluations?.map((ev) => (
                <TableRow
                  key={ev.id}
                  className="transition-colors hover:bg-muted/50 cursor-pointer"
                >
                  <TableCell className="font-medium">{ev.subject}</TableCell>
                  <TableCell>
                    {dashboardStats.submissionsPerForm[ev.id] || 0}/35
                  </TableCell>
                  <TableCell className="font-headline">4.52/5.0</TableCell>
                  <TableCell className="text-right">
                    <Badge variant='default' className='bg-green-100 text-green-800 border-green-200'>Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      </>}
    </div>
  );
}

    
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';
import { Users, GraduationCap, FileText, DatabaseZap } from 'lucide-react';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { EvaluationForm, EvaluationSubmission } from '@/lib/types';
import React from 'react';
import { subMonths, format } from 'date-fns';

const chartConfig = {
  submissions: {
    label: 'Submissions',
    color: 'hsl(var(--chart-1))',
  },
};

export default function AdminDashboard() {
  const { firestore } = useFirebase();

  const studentsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'students') : null),
    [firestore]
  );
  const teachersQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'teachers') : null),
    [firestore]
  );
  const formsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'evaluationForms') : null),
    [firestore]
  );
  const submissionsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'evaluationSubmissions') : null),
    [firestore]
  );

  const { data: students, isLoading: l1 } = useCollection(studentsQuery);
  const { data: teachers, isLoading: l2 } = useCollection(teachersQuery);
  const { data: forms, isLoading: l3 } = useCollection<EvaluationForm>(
    formsQuery
  );
  const { data: submissions, isLoading: l4 } =
    useCollection<EvaluationSubmission>(submissionsQuery);

  const chartData = useMemoFirebase(() => {
    if (!submissions) return [];

    const now = new Date();
    const monthlySubmissions = Array.from({ length: 6 }, (_, i) => {
      const d = subMonths(now, 5 - i);
      return { month: format(d, 'MMMM'), submissions: 0 };
    });

    submissions.forEach((sub) => {
      const subDate = new Date(sub.submissionDate);
      const monthStr = format(subDate, 'MMMM');
      const monthData = monthlySubmissions.find((m) => m.month === monthStr);
      if (monthData) {
        monthData.submissions++;
      }
    });

    return monthlySubmissions;
  }, [submissions]);

  const isLoading = l1 || l2 || l3 || l4;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {teachers?.length || 0}
          </div>
          <p className="text-xs text-muted-foreground">
            Currently active
          </p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {students?.length || 0}
          </div>
          <p className="text-xs text-muted-foreground">
            Enrolled in the system
          </p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Forms</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {forms?.length || 0}
          </div>
          <p className="text-xs text-muted-foreground">
            For the current semester
          </p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Submissions
          </CardTitle>
          <DatabaseZap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {submissions?.length || 0}
          </div>
          <p className="text-xs text-muted-foreground">Across all forms</p>
        </CardContent>
      </Card>
      <Card className="col-span-1 md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Evaluation Submissions
          </CardTitle>
          <CardDescription>Last 6 months</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="submissions"
                  fill="var(--color-submissions)"
                  radius={8}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

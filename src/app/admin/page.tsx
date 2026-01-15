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
import {
  Users,
  GraduationCap,
  FileText,
  DatabaseZap,
  Sprout,
} from 'lucide-react';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { EvaluationForm, EvaluationSubmission } from '@/lib/types';
import React from 'react';
import { subMonths, format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const chartConfig = {
  submissions: {
    label: 'Submissions',
    color: 'hsl(var(--chart-1))',
  },
};

export default function AdminDashboard() {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = React.useState(false);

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
      if (sub.submittedAt) {
        const subDate = new Date(sub.submittedAt);
        const monthStr = format(subDate, 'MMMM');
        const monthData = monthlySubmissions.find((m) => m.month === monthStr);
        if (monthData) {
          monthData.submissions++;
        }
      }
    });

    return monthlySubmissions;
  }, [submissions]);

  const handleSeedData = async () => {
    if (!firestore) return;
    setIsSeeding(true);
    try {
      const batch = writeBatch(firestore);

      // --- USER IDs (must match auth users if you want to test dashboards) ---
      const teacherId = 'T8iXv2i8gOfw1gG3Y4jK5kC9lGh1'; // Corresponds to teacher@evalmax.edu
      const studentId = 'eY2kP5nC8vA3rB6tG9sV1wX4iFh2'; // Corresponds to student@evalmax.edu
      const teacher2Id = 'TCH-001';

      // --- 1. Seed Teachers ---
      const teacherRef = doc(firestore, 'teachers', teacherId);
      batch.set(teacherRef, {
        id: teacherId,
        teacherID: "TCH-006",
        firstName: "Kenneth",
        lastName: "Mendoza",
        email: "teacher@evalmax.edu",
        department: "Information Technology Department",
        subjects: ["DBMS", "SIA"]
      });

      const teacher2Ref = doc(firestore, 'teachers', teacher2Id);
      batch.set(teacher2Ref, {
        id: teacher2Id,
        teacherID: "TCH-001",
        firstName: "Maricel",
        lastName: "Navarro",
        email: "maricel.navarro@jmcf.edu",
        department: "IT Department",
        subjects: ["Web Systems and Technologies"]
      });
      
      // --- 2. Seed Student ---
      const studentRef = doc(firestore, 'students', studentId);
      batch.set(studentRef, {
        id: studentId,
        studentId: "2024-00123",
        firstName: "Liam Joseph",
        lastName: "Alvarez",
        email: "student@evalmax.edu",
        course: "BSIT",
        yearLevel: 2,
        section: "BSIT 2A"
      });

      // --- 3. Seed Questions ---
      const q1Ref = doc(firestore, 'questions', 'q1_te');
      batch.set(q1Ref, { id: 'q1_te', text: 'The teacher explains lessons clearly.', type: 'Likert', category: 'Teaching Effectiveness' });
      const q2Ref = doc(firestore, 'questions', 'q2_c');
      batch.set(q2Ref, { id: 'q2_c', text: 'Does the teacher arrive on time?', type: 'YesNo', category: 'Professionalism' });
      const q3Ref = doc(firestore, 'questions', 'q3_sa');
      batch.set(q3Ref, { id: 'q3_sa', text: 'What can the teacher improve?', type: 'ShortAnswer', category: 'Comments' });

      // --- 4. Seed Evaluation Forms ---
      const form1Id = 'FORM-001';
      const form1Ref = doc(firestore, 'evaluationForms', form1Id);
      batch.set(form1Ref, {
        id: form1Id,
        subject: 'Database Management Systems',
        description: 'Midterm Evaluation for DBMS.',
        teacherId: teacherId,
        questionIds: ['q1_te', 'q2_c', 'q3_sa'],
        status: 'Active',
        dueDate: '2026-02-10'
      });

      const form2Id = 'FORM-002';
      const form2Ref = doc(firestore, 'evaluationForms', form2Id);
      batch.set(form2Ref, {
        id: form2Id,
        subject: 'Web Systems and Technologies',
        description: 'Midterm Evaluation for WebSys.',
        teacherId: teacher2Id,
        questionIds: ['q1_te', 'q2_c'],
        status: 'Active',
        dueDate: '2026-02-10'
      });

      // --- 5. Seed Evaluation Submissions ---
      const submission1Ref = doc(collection(firestore, 'evaluationSubmissions'));
      batch.set(submission1Ref, {
        id: submission1Ref.id,
        studentId: studentId,
        evaluationFormId: form2Id, // For Ms. Maricel Navarro
        teacherId: teacher2Id,
        submittedAt: new Date('2026-01-15T10:00:00').toISOString(),
        ratings: { teachingEffectiveness: 5, communication: 5, classroomManagement: 5, support: 5, professionalism: 5 },
        comments: 'Ms. Navarro is a great teacher!',
        sentiment: 'Positive'
      });

      const submission2Ref = doc(collection(firestore, 'evaluationSubmissions'));
       batch.set(submission2Ref, {
        id: submission2Ref.id,
        studentId: "ANONYMOUS_STUDENT_1",
        evaluationFormId: form1Id, // For Mr. Kenneth Mendoza
        teacherId: teacherId,
        submittedAt: new Date().toISOString(),
        ratings: { teachingEffectiveness: 5, communication: 4, classroomManagement: 4, support: 5, professionalism: 5 },
        comments: "The teacher explains complicated topics clearly and gives examples.",
        sentiment: 'Positive'
      });


      await batch.commit();

      toast({
        title: 'Database Seeded!',
        description: 'Sample data has been created for all user roles.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error Seeding Data',
        description: error.message,
      });
      console.error(error);
    } finally {
      setIsSeeding(false);
    }
  };

  const isLoading = l1 || l2 || l3 || l4;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {isLoading ? (
                <div className="h-8 w-12 bg-muted-foreground/20 animate-pulse rounded-md" />
              ) : (
                teachers?.length || 0
              )}
            </div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {isLoading ? (
                <div className="h-8 w-12 bg-muted-foreground/20 animate-pulse rounded-md" />
              ) : (
                students?.length || 0
              )}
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
              {isLoading ? (
                <div className="h-8 w-12 bg-muted-foreground/20 animate-pulse rounded-md" />
              ) : (
                forms?.length || 0
              )}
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
              {isLoading ? (
                <div className="h-8 w-12 bg-muted-foreground/20 animate-pulse rounded-md" />
              ) : (
                submissions?.length || 0
              )}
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
            {isLoading ? (
              <div className="w-full h-[300px] bg-muted-foreground/10 animate-pulse rounded-md" />
            ) : (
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
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Database Tools</CardTitle>
          <CardDescription>
            Use these tools to manage the application's data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleSeedData} disabled={isSeeding}>
            <Sprout className="mr-2" />
            {isSeeding ? 'Seeding...' : 'Seed Sample Data'}
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            Populate the database with sample teachers, students, questions,
            evaluations, and submissions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

    
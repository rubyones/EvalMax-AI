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
import { mockStudent } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const evaluations = [
    { id: '1', course: 'Advanced Calculus', teacher: 'Mr. David Chen', deadline: 'Dec 15, 2024', status: 'Not Started' },
    { id: '2', course: 'Intro to Philosophy', teacher: 'Dr. Anna Schmidt', deadline: 'Dec 15, 2024', status: 'Completed' },
    { id: '3', course: 'Modern Art History', teacher: 'Prof. Chloe Davis', deadline: 'Dec 12, 2024', status: 'Not Started' },
    { id: '4', course: 'Quantum Physics I', teacher: 'Dr. Ben Carter', deadline: 'Dec 18, 2024', status: 'Not Started' },
]

export default function StudentDashboard() {
  const pendingEvaluationsCount = evaluations.filter(e => e.status === 'Not Started').length;
  const completedEvaluationsCount = evaluations.length - pendingEvaluationsCount;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-6 space-y-6 lg:space-y-0">
        <div className="lg:col-span-2">
            <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Available Evaluations</CardTitle>
                    <CardDescription>Fall 2024 Semester</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead className="hidden md:table-cell">Teacher</TableHead>
                            <TableHead className="hidden sm:table-cell">Deadline</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {evaluations.map((ev) => (
                            <TableRow key={ev.course} className="group transition-colors hover:bg-muted/50">
                                <TableCell className="font-medium">{ev.course}</TableCell>
                                <TableCell className="hidden md:table-cell text-muted-foreground">{ev.teacher}</TableCell>
                                <TableCell className="hidden sm:table-cell text-muted-foreground">{ev.deadline}</TableCell>
                                <TableCell>
                                    <Badge variant={ev.status === 'Completed' ? 'default' : 'secondary'} className={`transition-colors ${ev.status === 'Completed' ? 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200/80' : 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200/80'}`}>{ev.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {ev.status === 'Not Started' && (
                                        <Button asChild className="font-bold bg-accent text-accent-foreground shadow-md hover:bg-accent/90 transition-transform transform group-hover:scale-105">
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
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
            <Card className="bg-gradient-to-br from-primary/90 to-primary text-primary-foreground shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Welcome back, {mockStudent.name.split(' ')[0]}!</CardTitle>
                    <CardDescription className="text-primary-foreground/80">Here's a summary of your evaluations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Card className="bg-card/20 text-card-foreground border-white/20 hover:bg-card/30 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Evaluations</CardTitle>
                            <Star className="h-4 w-4 text-primary-foreground/80" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold font-headline">{pendingEvaluationsCount}</div>
                            <p className="text-xs text-primary-foreground/80">to be completed</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-card/20 text-card-foreground border-white/20 hover:bg-card/30 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completed Evaluations</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-primary-foreground/80" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold font-headline">{completedEvaluationsCount}</div>
                            <p className="text-xs text-primary-foreground/80">already submitted</p>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}

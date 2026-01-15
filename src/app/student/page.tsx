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
import { ArrowRight } from 'lucide-react';

const evaluations = [
    { course: 'Advanced Calculus', teacher: 'Mr. David Chen', deadline: 'Dec 15, 2024', status: 'Not Started' },
    { course: 'Intro to Philosophy', teacher: 'Dr. Anna Schmidt', deadline: 'Dec 15, 2024', status: 'Completed' },
    { course: 'Modern Art History', teacher: 'Prof. Chloe Davis', deadline: 'Dec 12, 2024', status: 'Not Started' },
    { course: 'Quantum Physics I', teacher: 'Dr. Ben Carter', deadline: 'Dec 18, 2024', status: 'Not Started' },
]

export default function StudentDashboard() {
  const pendingEvaluationsCount = evaluations.filter(e => e.status === 'Not Started').length;

  return (
    <div className="space-y-6">
        <div className="p-4 bg-card rounded-lg border">
            <h1 className="font-headline text-3xl">Welcome back, {mockStudent.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground">You have <span className="font-bold text-primary">{pendingEvaluationsCount}</span> evaluation{pendingEvaluationsCount === 1 ? '' : 's'} to complete.</p>
        </div>
        
        <Card>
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
                                <Badge variant={ev.status === 'Completed' ? 'default' : 'secondary'} className={ev.status === 'Completed' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-amber-100 text-amber-800 border-amber-200'}>{ev.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {ev.status === 'Not Started' && (
                                    <Button className="font-bold bg-accent text-accent-foreground shadow-md hover:bg-accent/90 transition-transform transform group-hover:scale-105">
                                        Start <ArrowRight className="ml-2 h-4 w-4" />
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
  );
}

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


const evaluations = [
    { course: 'Advanced Calculus', teacher: 'Mr. David Chen', deadline: 'Dec 15, 2024', status: 'Not Started' },
    { course: 'Intro to Philosophy', teacher: 'Dr. Anna Schmidt', deadline: 'Dec 15, 2024', status: 'Completed' },
    { course: 'Modern Art History', teacher: 'Prof. Chloe Davis', deadline: 'Dec 12, 2024', status: 'Not Started' },
    { course: 'Quantum Physics I', teacher: 'Dr. Ben Carter', deadline: 'Dec 18, 2024', status: 'Not Started' },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
        <Card className="border-0 shadow-none">
            <CardHeader className="p-0">
                <CardTitle className="font-headline text-3xl">Welcome back, {mockStudent.name.split(' ')[0]}!</CardTitle>
                <CardDescription>You have {evaluations.filter(e => e.status === 'Not Started').length} evaluations to complete.</CardDescription>
            </CardHeader>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Available Evaluations</CardTitle>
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
                        <TableRow key={ev.course}>
                            <TableCell className="font-medium">{ev.course}</TableCell>
                            <TableCell className="hidden md:table-cell">{ev.teacher}</TableCell>
                            <TableCell className="hidden sm:table-cell">{ev.deadline}</TableCell>
                            <TableCell>
                                <Badge variant={ev.status === 'Completed' ? 'default' : 'secondary'} className={ev.status === 'Completed' ? 'bg-green-600' : 'bg-amber-400'}>{ev.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {ev.status === 'Not Started' && (
                                    <Button className="font-bold bg-accent text-accent-foreground shadow-md hover:bg-accent/90">
                                        Start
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

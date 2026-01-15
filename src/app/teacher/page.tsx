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

const evaluations = [
    { course: 'Advanced Calculus', code: 'MATH-301', submissions: '32/35', status: 'Completed', avgScore: '4.8/5.0' },
    { course: 'Linear Algebra', code: 'MATH-205', submissions: '28/30', status: 'Completed', avgScore: '4.6/5.0' },
    { course: 'Intro to Statistics', code: 'STAT-101', submissions: '45/50', status: 'In Progress', avgScore: 'N/A' },
    { course: 'Differential Equations', code: 'MATH-302', submissions: '25/28', status: 'Completed', avgScore: '4.7/5.0' },
]

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Courses</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">4</div>
                    <p className="text-xs text-muted-foreground">in current semester</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Completion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">92%</div>
                    <p className="text-xs text-muted-foreground">+2% from last semester</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall Avg. Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">4.7</div>
                    <p className="text-xs text-muted-foreground">out of 5.0</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">1</div>
                    <p className="text-xs text-muted-foreground">Fall 2024</p>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Recent Evaluations</CardTitle>
                <CardDescription>Overview of your course evaluations for the current semester.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Course</TableHead>
                        <TableHead className="hidden sm:table-cell">Course Code</TableHead>
                        <TableHead className="hidden md:table-cell">Submissions</TableHead>
                        <TableHead className="hidden md:table-cell">Avg. Score</TableHead>
                        <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {evaluations.map((ev) => (
                        <TableRow key={ev.code}>
                            <TableCell className="font-medium">{ev.course}</TableCell>
                            <TableCell className="hidden sm:table-cell">{ev.code}</TableCell>
                            <TableCell className="hidden md:table-cell">{ev.submissions}</TableCell>
                            <TableCell className="font-headline hidden md:table-cell">{ev.avgScore}</TableCell>
                            <TableCell>
                                <Badge variant={ev.status === 'Completed' ? 'default' : 'secondary'} className={ev.status === 'Completed' ? 'bg-green-600' : ''}>{ev.status}</Badge>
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

'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { Student } from "@/lib/types";
import { collection } from "firebase/firestore";
import { GraduationCap } from "lucide-react";

export default function StudentsPage() {
    const { firestore } = useFirebase();

    const studentsQuery = useMemoFirebase(
        () => (firestore ? collection(firestore, 'students') : null),
        [firestore]
    );

    const { data: students, isLoading } = useCollection<Student>(studentsQuery);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <GraduationCap /> Student Management
                </CardTitle>
                <CardDescription>
                    View all students enrolled in the system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <p>Loading students...</p> :
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Course</TableHead>
                                <TableHead>Year & Section</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {students?.map(student => (
                                <TableRow key={student.id}>
                                    <TableCell>{student.studentId}</TableCell>
                                    <TableCell className="font-medium">{student.firstName} {student.lastName}</TableCell>
                                    <TableCell>{student.email}</TableCell>
                                    <TableCell>{student.course}</TableCell>
                                    <TableCell>{student.yearLevel}{student.section}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                }
            </CardContent>
        </Card>
    )
}

'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { Teacher } from "@/lib/types";
import { collection } from "firebase/firestore";
import { Users } from "lucide-react";

export default function TeachersPage() {
    const { firestore } = useFirebase();

    const teachersQuery = useMemoFirebase(
        () => (firestore ? collection(firestore, 'teachers') : null),
        [firestore]
    );

    const { data: teachers, isLoading } = useCollection<Teacher>(teachersQuery);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Users /> Teacher Management
                </CardTitle>
                <CardDescription>
                    View all teachers in the system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <p>Loading teachers...</p> :
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Teacher ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Subjects</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teachers?.map(teacher => (
                                <TableRow key={teacher.id}>
                                    <TableCell>{teacher.teacherID}</TableCell>
                                    <TableCell className="font-medium">{teacher.firstName} {teacher.lastName}</TableCell>
                                    <TableCell>{teacher.email}</TableCell>
                                    <TableCell>{teacher.department}</TableCell>
                                    <TableCell>{teacher.subjects.join(', ')}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                }
            </CardContent>
        </Card>
    )
}

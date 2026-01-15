import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DatabaseZap } from "lucide-react";

export default function SessionsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <DatabaseZap /> Evaluation Sessions
                </CardTitle>
                <CardDescription>
                    Manage evaluation periods and assignments. This feature is coming soon.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>Check back later for tools to create, monitor, and finalize evaluation sessions.</p>
            </CardContent>
        </Card>
    )
}

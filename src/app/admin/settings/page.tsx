import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Settings /> Admin Settings
                </CardTitle>
                <CardDescription>
                    Manage system-wide settings. This feature is coming soon.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>Administrator settings and application configuration options will be available here in a future update.</p>
            </CardContent>
        </Card>
    )
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PenSquare } from "lucide-react";
import Link from "next/link";

function LoginForm({ role }: { role: "student" | "teacher" | "admin" }) {
  const roleCapitalized = role.charAt(0).toUpperCase() + role.slice(1);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`${role}-email`}>Email</Label>
        <Input
          id={`${role}-email`}
          type="email"
          placeholder="m@example.com"
          defaultValue={`${role}@evalmax.edu`}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${role}-password`}>Password</Label>
        <Input
          id={`${role}-password`}
          type="password"
          defaultValue="password"
        />
      </div>
      <Button asChild className="w-full font-bold bg-accent text-accent-foreground shadow-md hover:bg-accent/90 focus-visible:ring-accent">
        <Link href={`/${role}`}>
          Login as {roleCapitalized}
        </Link>
      </Button>
      <p className="text-xs text-center text-muted-foreground">
        This is a demo. You can login with the pre-filled credentials.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary mb-4">
            <PenSquare className="size-8 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-4xl">EvalMax</CardTitle>
          <CardDescription>
            The comprehensive evaluation solution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="teacher">Teacher</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>
            <TabsContent value="student" className="pt-6">
              <LoginForm role="student" />
            </TabsContent>
            <TabsContent value="teacher" className="pt-6">
              <LoginForm role="teacher" />
            </TabsContent>
            <TabsContent value="admin" className="pt-6">
              <LoginForm role="admin" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}

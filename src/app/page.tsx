'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PenSquare } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import {
  initiateEmailSignIn,
} from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

function LoginForm({ role }: { role: 'student' | 'teacher' | 'admin' }) {
  const roleCapitalized = role.charAt(0).toUpperCase() + role.slice(1);
  const auth = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState(`${role}@evalmax.edu`);
  const [password, setPassword] = useState('password');

  const handleLogin = () => {
    initiateEmailSignIn(auth, email, password);
    router.push(role === 'admin' ? '/admin' : `/${role}`);
  };

  return (
    <div className="space-y-4">
       <div className="space-y-2">
        <Label htmlFor={`email-${role}`}>Email</Label>
        <Input
          id={`email-${role}`}
          type="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`password-${role}`}>Password</Label>
        <Input 
          id={`password-${role}`} 
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <Button
        onClick={handleLogin}
        className="w-full font-bold bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 focus-visible:ring-accent transform hover:scale-105 transition-transform"
      >
        Login as {roleCapitalized}
      </Button>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-background to-muted/40 p-4">
      <Card className="w-full max-w-md shadow-2xl border-2 border-primary/10 bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary mb-4 shadow-lg">
            <PenSquare className="size-10 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-5xl">EvalMax</CardTitle>
          <CardDescription className="text-base">
            The comprehensive evaluation solution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted/60">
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

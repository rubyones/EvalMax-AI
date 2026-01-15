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
import { useFirebase } from '@/firebase';
import { updatePassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { user, auth } = useFirebase();
  const { toast } = useToast();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [newPassword, setNewPassword] = useState('');

  const handleUpdateProfile = async () => {
    if (user) {
      try {
        await updateProfile(user, { displayName });
        toast({ title: 'Profile updated successfully!' });
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error updating profile',
          description: error.message,
        });
      }
    }
  };

  const handleUpdatePassword = async () => {
    if (user && newPassword) {
      try {
        await updatePassword(user, newPassword);
        setNewPassword('');
        toast({ title: 'Password updated successfully!' });
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error updating password',
          description: error.message,
        });
      }
    }
  };
  
  const handleResetPassword = () => {
    if(user && user.email) {
      sendPasswordResetEmail(auth, user.email)
        .then(() => {
          toast({ title: "Password reset email sent!" });
        })
        .catch((error) => {
          toast({
            variant: "destructive",
            title: "Error sending password reset email",
            description: error.message,
          });
        });
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Settings</CardTitle>
          <CardDescription>Manage your account settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>
          <Button onClick={handleUpdateProfile}>Update Profile</Button>

          <hr />

          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter a new password"
            />
          </div>
          <Button onClick={handleUpdatePassword} disabled={!newPassword}>
            Update Password
          </Button>
          
           <hr />
          
          <div className="space-y-2">
             <Label>Reset Password</Label>
             <p className="text-sm text-muted-foreground">
                If you've forgotten your password, you can request a password reset email.
              </p>
          </div>
           <Button onClick={handleResetPassword} variant="outline">
            Send Password Reset Email
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}

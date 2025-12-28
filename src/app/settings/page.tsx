
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth, useFirestore, setDocumentNonBlocking, useDoc, useMemoFirebase } from '@/firebase';
import { updateProfile, deleteUser, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'student' | 'mentor' | ''>('');
  const [currentlyPursuing, setCurrentlyPursuing] = useState('');
  const [expertise, setExpertise] = useState('');
  const [about, setAbout] = useState('');
  const [language, setLanguage] = useState('');
  const [country, setCountry] = useState('');
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (user && userData) {
      setFirstName(userData.firstName || '');
      setLastName(userData.lastName || '');
      setEmail(user.email || '');
      setUserType(userData.userType || 'student'); // Default to student
      setCurrentlyPursuing(userData.currentlyPursuing || '');
      setExpertise(userData.expertise || '');
      setAbout(userData.about || '');
      setLanguage(userData.language || '');
      setCountry(userData.country || '');
      setEmailNotificationsEnabled(userData.emailNotificationsEnabled !== false); // Default to true
    } else if (user) {
        // Fallback to user display name if firestore doc is slow
        const nameParts = user.displayName?.split(' ') || ['', ''];
        setFirstName(nameParts[0] || '');
        setLastName(nameParts.slice(1).join(' ') || '');
        setEmail(user.email || '');
    }
  }, [user, userData]);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !auth || !firestore) return;
    
    setIsSaving(true);
    const newDisplayName = `${firstName} ${lastName}`.trim();

    try {
      // Update Firebase Auth profile
      await updateProfile(user, { displayName: newDisplayName });

      // Update Firestore document
      const userRef = doc(firestore, 'users', user.uid);
      setDocumentNonBlocking(userRef, {
        firstName,
        lastName,
        userType,
        currentlyPursuing,
        expertise,
        about,
        language,
        country,
        emailNotificationsEnabled,
      }, { merge: true });

      toast({
        title: 'Success!',
        description: 'Your profile has been updated.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error updating profile',
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
      if (!user || !auth || !user.email) return;

      setIsDeleting(true);
      
      const credential = EmailAuthProvider.credential(user.email, password);
      
      try {
        await reauthenticateWithCredential(user, credential);
        await deleteUser(user);
        toast({
            title: 'Account Deleted',
            description: 'Your account has been successfully deleted.',
        });
        router.push('/');
      } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Error deleting account',
            description: error.code === 'auth/wrong-password' ? 'Incorrect password. Please try again.' : error.message,
        });
      } finally {
        setIsDeleting(false);
        setPassword(''); // Clear password field
      }
  };

  if (isUserLoading || isUserDataLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6 max-w-4xl">
      <div className="space-y-2 mb-12">
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and profile information.
        </p>
      </div>

      <div className="space-y-8">
        <form onSubmit={handleProfileUpdate}>
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>
                This is how others will see you on the site.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input
                      id="first-name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input
                      id="last-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      disabled
                    />
                </div>
                <div className="space-y-2">
                    <Label>Profile Type</Label>
                     <RadioGroup
                        value={userType}
                        onValueChange={(value) => setUserType(value as 'student' | 'mentor')}
                        className="flex gap-4"
                        >
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="student" id="student" />
                            <Label htmlFor="student">Student</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="mentor" id="mentor" />
                            <Label htmlFor="mentor">Mentor</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="about">About Me</Label>
                    <Textarea 
                        id="about"
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        placeholder="Tell us a little bit about yourself..."
                        className="min-h-[100px]"
                    />
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {userType === 'mentor' ? (
                        <div className="space-y-2">
                            <Label htmlFor="expertise">Area of Expertise</Label>
                            <Input
                                id="expertise"
                                value={expertise}
                                onChange={(e) => setExpertise(e.target.value)}
                                placeholder="e.g., Software Engineering"
                            />
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <Label htmlFor="currently-pursuing">Currently Pursuing</Label>
                            <Input
                                id="currently-pursuing"
                                value={currentlyPursuing}
                                onChange={(e) => setCurrentlyPursuing(e.target.value)}
                                placeholder="e.g., High School"
                            />
                        </div>
                    )}
                     <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Input
                        id="language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                         placeholder="e.g., English"
                      />
                    </div>
                 </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g., USA"
                    />
                  </div>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button type="submit" disabled={isSaving}>
                  {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
            </CardFooter>
          </Card>
        </form>

        <Card>
            <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage how you receive notifications from Dream Bridge.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="email-notifications" className="font-semibold">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive emails about your account, new features, and recommendations.</p>
                    </div>
                    <Switch
                        id="email-notifications"
                        checked={emailNotificationsEnabled}
                        onCheckedChange={setEmailNotificationsEnabled}
                    />
                </div>
            </CardContent>
             <CardFooter className="flex justify-end">
                <Button onClick={handleProfileUpdate} disabled={isSaving}>
                  {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Preferences
                </Button>
              </CardFooter>
        </Card>

        <Card className="border-destructive">
            <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
                 <CardDescription>
                    These actions are permanent and cannot be undone.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
                <div>
                    <h4 className="font-semibold">Delete Your Account</h4>
                    <p className="text-sm text-muted-foreground">Once you delete your account, all of your data will be permanently removed.</p>
                </div>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive">Delete Account</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your account and remove your data from our servers. To confirm, please enter your password.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                         <div className="space-y-2">
                            <Label htmlFor="password-confirm" className="sr-only">Password</Label>
                            <Input
                                id="password-confirm"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => setPassword('')}>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteAccount} disabled={isDeleting || !password}>
                                {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Delete Account
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

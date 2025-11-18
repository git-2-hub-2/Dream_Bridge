import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

export default function SettingsPage() {
    return (
        <div>
            <div className="space-y-0.5">
                <h2 className="text-2xl font-bold tracking-tight font-headline">Settings</h2>
                <p className="text-muted-foreground">
                    Manage your account settings, profile, and notification preferences.
                </p>
            </div>
            <Separator className="my-6" />
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                        <CardDescription>Update your personal information.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" defaultValue="Student" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" defaultValue="student@example.com" disabled />
                        </div>
                        <Button>Update Profile</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Notifications</CardTitle>
                        <CardDescription>Choose how you want to be notified.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="flex items-center space-x-2">
                            <Checkbox id="email-notifications" defaultChecked />
                            <Label htmlFor="email-notifications">Email Notifications</Label>
                        </div>
                        <p className="text-sm text-muted-foreground">Receive updates, reminders, and important announcements via email.</p>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="sms-notifications" />
                            <Label htmlFor="sms-notifications">SMS Notifications</Label>
                        </div>
                        <p className="text-sm text-muted-foreground">Get critical alerts and reminders on your mobile device.</p>
                        <Button>Save Preferences</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
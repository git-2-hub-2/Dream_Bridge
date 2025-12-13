
'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  MessageSquare,
  Search,
  UserPlus,
  Send,
  ArrowLeft,
  GraduationCap,
  HardHat,
  Book,
  Briefcase,
  Stethoscope,
  PlusCircle,
  Users,
  Loader2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, serverTimestamp } from 'firebase/firestore';

const mentors = [
  {
    name: 'Dr. Evelyn Reed',
    role: 'AI Researcher @ Google',
    specialty: 'Machine Learning',
    avatar: 'https://picsum.photos/seed/mentor1/200/200',
    online: true,
  },
  {
    name: 'Marcus Chen',
    role: 'Lead Game Developer @ Epic Games',
    specialty: 'Game Design',
    avatar: 'https://picsum.photos/seed/mentor2/200/200',
    online: false,
  },
  {
    name: 'Aisha Khan',
    role: 'Senior UX Designer @ Adobe',
    specialty: 'User Experience',
    avatar: 'https://picsum.photos/seed/mentor3/200/200',
    online: true,
  },
  {
    name: 'Ben Carter',
    role: 'Astrophysicist @ NASA',
    specialty: 'Space Exploration',
    avatar: 'https://picsum.photos/seed/mentor4/200/200',
    online: false,
  },
];

const peers = [
  {
    name: 'Leo Maxwell',
    interests: ['Coding', 'Robotics'],
    avatar: 'https://picsum.photos/seed/peer1/200/200',
    online: true,
  },
  {
    name: 'Sofia Reyes',
    interests: ['Digital Art', 'Storytelling'],
    avatar: 'https://picsum.photos/seed/peer2/200/200',
    online: true,
  },
  {
    name: 'Jamal Green',
    interests: ['Biology', 'Chess'],
    avatar: 'https://picsum.photos/seed/peer3/200/200',
    online: false,
  },
];

const allCommunities = [
  { name: 'Engineering', icon: HardHat, skills: ['Problem-Solving', 'Java/Python', 'Data Structures', 'Robotics', 'Back-end', 'Front-end', 'Cloud'] },
  { name: 'Medicine & Healthcare', icon: Stethoscope, skills: ['Biology', 'Chemistry', 'Anatomy', 'Clinical Work'] },
  { name: 'Business & MBA', icon: Briefcase, skills: ['Leadership', 'Finance', 'Marketing', 'Negotiation', 'Public Speaking', 'Project Management'] },
  { name: 'Creative Arts', icon: Users, skills: ['Digital Art', 'Storytelling', 'Graphic Design', 'Animation/VFX'] },
  { name: 'Higher Secondary (12th)', icon: GraduationCap, skills: [] }, // General
  { name: 'Secondary (10th)', icon: Book, skills: [] }, // General
];

type ChatTarget = {
  id: string;
  name: string;
  avatar?: string;
  icon?: React.ElementType;
};

type ChatMessage = {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string | null;
  createdAt: any; // Can be Date or Firestore Timestamp
}

function ChatWindow({
  chatTarget,
  onBack,
}: {
  chatTarget: ChatTarget;
  onBack: () => void;
}) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore || !chatTarget) return null;
    const messagesRef = collection(firestore, 'community_messages', chatTarget.id, 'messages');
    return query(messagesRef, orderBy('createdAt', 'asc'));
  }, [firestore, chatTarget]);

  const { data: messages, isLoading } = useCollection<ChatMessage>(messagesQuery);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !user || !firestore || !chatTarget) return;

    setIsSending(true);

    const messagesRef = collection(firestore, 'community_messages', chatTarget.id, 'messages');
    
    await addDocumentNonBlocking(messagesRef, {
      content: input.trim(),
      senderId: user.uid,
      senderName: user.displayName || 'Anonymous User',
      senderAvatar: user.photoURL || null,
      createdAt: serverTimestamp(),
    });

    setInput('');
    setIsSending(false);
  };


  return (
    <Card className="flex flex-col h-[600px]">
      <CardHeader className="flex flex-row items-center gap-4 border-b">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Avatar>
          {chatTarget.avatar ? (
            <AvatarImage src={chatTarget.avatar} alt={chatTarget.name} />
          ) : chatTarget.icon ? (
            <AvatarFallback className="bg-primary text-primary-foreground"><chatTarget.icon/></AvatarFallback>
          ) : null}
          <AvatarFallback>{chatTarget.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="font-semibold">{chatTarget.name}</h3>
        <div className="ml-auto">
            <Button><UserPlus className="mr-2 h-4 w-4" /> Join</Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-6" viewportRef={scrollAreaRef}>
          <div className="space-y-4">
             {isLoading && <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}
            
            {!isLoading && messages && messages.length === 0 && (
                <div className="text-center text-muted-foreground pt-8">
                    <p>No messages yet.</p>
                    <p>Be the first to say something!</p>
                </div>
            )}
            
            {messages?.map(message => (
              <div key={message.id} className={`flex items-end gap-2 ${message.senderId === user?.uid ? 'justify-end' : ''}`}>
                 {message.senderId !== user?.uid && (
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={message.senderAvatar || undefined} />
                        <AvatarFallback>{message.senderName.charAt(0)}</AvatarFallback>
                    </Avatar>
                 )}
                 <div className={`rounded-lg p-3 max-w-xs ${message.senderId === user?.uid ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p className="text-sm font-bold mb-1">{message.senderName}</p>
                    <p className="text-sm">{message.content}</p>
                 </div>
                 {message.senderId === user?.uid && (
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={user.photoURL || undefined} />
                        <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                 )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t pt-6">
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleSend();
            }}
            className="relative w-full flex gap-2"
        >
          <Input 
            placeholder="Type a message..." 
            className="flex-1" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isSending || !user}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isSending || !input.trim() || !user}
          >
            {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

export default function CommunityPage() {
  const [chatTarget, setChatTarget] = useState<ChatTarget | null>(null);
  const { user } = useUser();
  const firestore = useFirestore();

  const quizResponsesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, 'users', user.uid, 'personality_quiz_responses');
  }, [user, firestore]);

  const roadmapsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, 'users', user.uid, 'career_roadmaps');
  }, [user, firestore]);

  const { data: quizResponses } = useCollection(quizResponsesQuery);
  const { data: roadmaps } = useCollection(roadmapsQuery);

  const recommendedCommunities = useMemo(() => {
    const generalCommunities = allCommunities.filter(c => c.skills.length === 0);
    
    if (!quizResponses && !roadmaps) return generalCommunities;

    const userSkills = new Set(
      quizResponses
        ?.filter(r => r.category === 'skill')
        .map(r => r.response) || []
    );

    const careerTitles = new Set(
        roadmaps
        ?.flatMap(r => r.roadmapData?.careerPaths?.map((p: any) => p.title) || [])
        .filter(Boolean) || []
    );

    if (userSkills.size === 0 && careerTitles.size === 0) {
        return generalCommunities;
    }

    const recommended = allCommunities.filter(community => {
        if (community.skills.length === 0) return true;
        if (community.skills.some(skill => userSkills.has(skill))) return true;

        for (const title of Array.from(careerTitles)) {
            if (typeof title === 'string' && title.toLowerCase().includes(community.name.toLowerCase().split(' ')[0])) {
                return true;
            }
             if (typeof title === 'string' && community.skills.some(skill => title.toLowerCase().includes(skill.toLowerCase()))) {
                return true;
            }
        }
        
        return false;
    });
    
    return [...new Set([...recommended, ...generalCommunities])];

  }, [quizResponses, roadmaps]);

  if (chatTarget) {
    return (
      <div className="container mx-auto py-12 px-4 md:px-6">
        <ChatWindow
          chatTarget={chatTarget}
          onBack={() => setChatTarget(null)}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Connect & Grow
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Find mentors, join communities, and connect with peers who share your
          interests.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for mentors, peers, communities, or topics..."
            className="pl-10"
          />
        </div>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-headline font-bold mb-6">
          Recommended Communities for You
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {recommendedCommunities.map((community) => (
            <Card
              key={community.name}
              className="flex flex-col items-center justify-center text-center p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setChatTarget({id: community.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'), ...community})}
            >
              <div className="p-4 bg-primary rounded-full mb-4">
                <community.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">{community.name}</h3>
            </Card>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="flex flex-col items-center justify-center text-center p-6 hover:shadow-lg transition-shadow cursor-pointer border-dashed">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  <PlusCircle className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="font-semibold">Add a Community</h3>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create a new community</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new space for people to
                  connect.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g., Aspiring Writers"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subject" className="text-right">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="What is the main topic?"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Create Community</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-headline font-bold mb-6">
          Find a Mentor
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor) => (
            <Card key={mentor.name} className="text-center">
              <CardHeader>
                <Avatar className="w-24 h-24 mx-auto mb-4 relative">
                  <AvatarImage src={mentor.avatar} alt={mentor.name} />
                  <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
                  {mentor.online && (
                    <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 border-2 border-card" />
                  )}
                </Avatar>
                <h3 className="font-semibold text-lg">{mentor.name}</h3>
                <p className="text-sm text-muted-foreground">{mentor.role}</p>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">{mentor.specialty}</Badge>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => setChatTarget({id: mentor.name.toLowerCase().replace(/ /g, '-'), ...mentor})}
                >
                  <MessageSquare className="mr-2" /> Chat
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-headline font-bold mb-6">
          Connect with Peers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {peers.map((peer) => (
            <Card key={peer.name} className="text-center">
              <CardHeader>
                <Avatar className="w-24 h-24 mx-auto mb-4 relative">
                  <AvatarImage src={peer.avatar} alt={peer.name} />
                  <AvatarFallback>{peer.name.charAt(0)}</AvatarFallback>
                  {peer.online && (
                    <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 border-2 border-card" />
                  )}
                </Avatar>
                <h3 className="font-semibold text-lg">{peer.name}</h3>
              </CardHeader>
              <CardContent className="flex flex-wrap justify-center gap-2">
                {peer.interests.map((interest) => (
                  <Badge key={interest} variant="outline">
                    {interest}
                  </Badge>
                ))}
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setChatTarget({id: peer.name.toLowerCase().replace(/ /g, '-'), ...peer})}
                >
                  <UserPlus className="mr-2" /> Connect
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

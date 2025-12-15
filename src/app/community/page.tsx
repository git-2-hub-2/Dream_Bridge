
'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  MessageSquare,
  Search,
  UserPlus,
  Send,
  Users,
  Loader2,
  GraduationCap,
  HardHat,
  Book,
  Briefcase,
  Stethoscope,
  User,
  LogOut,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, useDoc } from '@/firebase';
import { collection, query, orderBy, serverTimestamp, doc, setDoc, getDoc, arrayUnion, arrayRemove, updateDoc, where } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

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
  { id: 'engineering', name: 'Engineering', icon: HardHat },
  { id: 'medicine-healthcare', name: 'Medicine & Healthcare', icon: Stethoscope },
  { id: 'business-mba', name: 'Business & MBA', icon: Briefcase },
  { id: 'creative-arts', name: 'Creative Arts', icon: Users },
  { id: 'higher-secondary-12th', name: 'Higher Secondary (12th)', icon: GraduationCap },
  { id: 'secondary-10th', name: 'Secondary (10th)', icon: Book },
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

type Community = {
    id: string;
    name: string;
    members: string[];
}

function ChatWindow({
  chatTarget,
}: {
  chatTarget: ChatTarget;
}) {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const communityDocRef = useMemoFirebase(() => {
    if (!firestore || !chatTarget) return null;
    return doc(firestore, 'communities', chatTarget.id);
  }, [firestore, chatTarget]);

  const { data: communityData, isLoading: isCommunityLoading } = useDoc<Community>(communityDocRef);
  const isMember = useMemo(() => communityData?.members?.includes(user?.uid || ''), [communityData, user]);

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore || !chatTarget) return null;
    const messagesRef = collection(firestore, 'community_messages', chatTarget.id, 'messages');
    return query(messagesRef, orderBy('createdAt', 'asc'));
  }, [firestore, chatTarget]);

  const { data: messages, isLoading: isLoadingMessages } = useCollection<ChatMessage>(messagesQuery);
  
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
  
  const handleToggleMembership = async () => {
      if(!user || !firestore || !chatTarget) return;
      
      setIsJoining(true);
      const communityRef = doc(firestore, 'communities', chatTarget.id);

      try {
          const communitySnap = await getDoc(communityRef);
          if (!communitySnap.exists()) {
              // Create community if it doesn't exist
              await setDoc(communityRef, { name: chatTarget.name, members: [user.uid] });
          } else {
              // Update members list
              await updateDoc(communityRef, {
                  members: isMember ? arrayRemove(user.uid) : arrayUnion(user.uid),
              });
          }
           toast({
                title: isMember ? "Left Community" : "Joined Community!",
                description: `You have ${isMember ? 'left' : 'joined'} the ${chatTarget.name} community.`,
            });
      } catch (error: any) {
           toast({
                variant: 'destructive',
                title: "Something went wrong",
                description: error.message || "Could not update your membership.",
           });
      } finally {
        setIsJoining(false);
      }
  }


  return (
    <Card className="flex flex-col h-[calc(100vh-10rem)]">
      <CardHeader className="flex flex-row items-center gap-4 border-b">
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
            <Button onClick={handleToggleMembership} disabled={isJoining || isCommunityLoading}>
                {isJoining ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (isMember ? <LogOut className="mr-2 h-4 w-4"/> : <UserPlus className="mr-2 h-4 w-4"/>)}
                {isJoining ? (isMember ? 'Leaving...' : 'Joining...') : (isMember ? 'Leave' : 'Join')}
            </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-6" viewportRef={scrollAreaRef}>
          <div className="space-y-4">
             {(isLoadingMessages || isCommunityLoading) && <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}
            
            {!(isLoadingMessages || isCommunityLoading) && messages && messages.length === 0 && (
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
            placeholder={isMember ? "Type a message..." : "Join the community to chat"}
            className="flex-1" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isSending || !user || !isMember}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isSending || !input.trim() || !user || !isMember}
          >
            {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

export default function CommunityPage() {
  const [activeChat, setActiveChat] = useState<ChatTarget | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useUser();
  const firestore = useFirestore();

  const joinedCommunitiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'communities'), where('members', 'array-contains', user.uid));
  }, [user, firestore]);

  const { data: joinedCommunities, isLoading: isLoadingJoined } = useCollection<Community>(joinedCommunitiesQuery);

  const filteredCommunities = useMemo(() => {
    return allCommunities.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const filteredMentors = useMemo(() => {
    return mentors.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const filteredPeers = useMemo(() => {
    return peers.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const ChatListItem = ({ target, isActive, onSelect }: { target: ChatTarget, isActive: boolean, onSelect: (target: ChatTarget) => void }) => (
    <div
      onClick={() => onSelect(target)}
      className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${isActive ? 'bg-muted' : 'hover:bg-muted'}`}
    >
      <Avatar>
          {target.avatar ? (
            <AvatarImage src={target.avatar} alt={target.name} />
          ) : target.icon ? (
            <AvatarFallback className="bg-primary text-primary-foreground"><target.icon/></AvatarFallback>
          ) : null}
          <AvatarFallback>{target.name.charAt(0)}</AvatarFallback>
        </Avatar>
      <div className="flex-1 truncate">
        <h4 className="font-semibold text-sm truncate">{target.name}</h4>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-8 h-full">
        {/* Left Column */}
        <Card className="h-[calc(100vh-10rem)] flex flex-col">
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-2 overflow-hidden">
            <ScrollArea className="h-full">
               <div className="space-y-4 p-2">
                 {isLoadingJoined && <div className="flex justify-center"><Loader2 className="h-6 w-6 animate-spin"/></div>}

                {/* Joined Communities */}
                {joinedCommunities && joinedCommunities.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-muted-foreground text-sm mb-2 px-2">Joined</h3>
                        {joinedCommunities.map(c => {
                             const communityDetails = allCommunities.find(ac => ac.id === c.id);
                             if (!communityDetails) return null;
                             return (
                                <ChatListItem 
                                    key={c.id} 
                                    target={{id: c.id, name: c.name, icon: communityDetails.icon}} 
                                    isActive={activeChat?.id === c.id} 
                                    onSelect={setActiveChat}
                                />
                             )
                        })}
                    </div>
                )}
                
                {/* All Communities */}
                {filteredCommunities.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-muted-foreground text-sm mb-2 px-2">All Communities</h3>
                        {filteredCommunities.map(c => (
                            <ChatListItem key={c.id} target={c} isActive={activeChat?.id === c.id} onSelect={setActiveChat}/>
                        ))}
                    </div>
                )}

                {/* Mentors */}
                {filteredMentors.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-muted-foreground text-sm mb-2 px-2">Mentors</h3>
                        {filteredMentors.map(m => (
                            <ChatListItem key={m.name} target={{id: m.name.toLowerCase().replace(/ /g, '-'), name: m.name, avatar: m.avatar, icon: User}} isActive={activeChat?.id === m.name.toLowerCase().replace(/ /g, '-')} onSelect={setActiveChat}/>
                        ))}
                    </div>
                )}

                 {/* Peers */}
                {filteredPeers.length > 0 && (
                     <div>
                        <h3 className="font-semibold text-muted-foreground text-sm mb-2 px-2">Peers</h3>
                        {filteredPeers.map(p => (
                            <ChatListItem key={p.name} target={{id: p.name.toLowerCase().replace(/ /g, '-'), name: p.name, avatar: p.avatar, icon: User}} isActive={activeChat?.id === p.name.toLowerCase().replace(/ /g, '-')} onSelect={setActiveChat}/>
                        ))}
                    </div>
                )}

              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div>
          {activeChat ? (
            <ChatWindow chatTarget={activeChat} />
          ) : (
            <Card className="flex items-center justify-center h-[calc(100vh-10rem)] text-center">
              <div className="text-muted-foreground">
                <MessageSquare className="h-16 w-16 mx-auto mb-4" />
                <h2 className="text-xl font-semibold">Welcome to the Community!</h2>
                <p>Select a chat from the left to start a conversation.</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

    
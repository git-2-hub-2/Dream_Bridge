
'use client';
import { useState, useEffect, useRef } from 'react';
import {
  useUser,
  useFirestore,
  useCollection,
  useMemoFirebase,
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
  useDoc,
} from '@/firebase';
import {
  collection,
  query,
  orderBy,
  limit,
  serverTimestamp,
  doc,
} from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import {
  Loader2,
  Send,
  ArrowLeft,
  Users,
  Code,
  HeartPulse,
  Paintbrush,
  Briefcase,
  GraduationCap,
  Scale,
  FlaskConical,
  Plane,
  Wrench,
  Landmark,
  Leaf,
  Bike,
  Handshake,
  Ship,
  Sun,
  Palette,
  Star,
  MoreHorizontal,
  Edit,
  Trash2,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

// A mapping from community ID to its display name and icon
const communityDetails: Record<string, { name: string; icon: React.ElementType }> = {
  'business-finance': { name: 'Business & Finance', icon: Briefcase },
  'technology-engineering': { name: 'Technology & Engineering', icon: Code },
  'healthcare-medicine': { name: 'Healthcare & Medicine', icon: HeartPulse },
  'education-training': { name: 'Education & Training', icon: GraduationCap },
  'arts-media-communication': { name: 'Arts, Media & Communication', icon: Paintbrush, },
  'law-public-policy': { name: 'Law & Public Policy', icon: Scale },
  'science-research': { name: 'Science & Research', icon: FlaskConical },
  'hospitality-tourism': { name: 'Hospitality & Tourism', icon: Plane },
  'trades-vocational-careers': { name: 'Trades & Vocational', icon: Wrench },
  'government-civil-services': { name: 'Government & Civil Services', icon: Landmark, },
  'agriculture-environmental-studies': { name: 'Agriculture & Environmental', icon: Leaf, },
  'sports-recreation': { name: 'Sports & Recreation', icon: Bike },
  'social-work-nonprofit-sector': { name: 'Social Work & Nonprofit', icon: Handshake, },
  'transportation-logistics': { name: 'Transportation & Logistics', icon: Ship },
  'energy-utilities': { name: 'Energy & Utilities', icon: Sun },
  'fashion-design': { name: 'Fashion & Design', icon: Palette },
};

export default function ChatRoomPage() {
  const params = useParams();
  const communityId = Array.isArray(params.id) ? params.id[0] : params.id;
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [message, setMessage] = useState('');
  
  const [editingMessage, setEditingMessage] = useState<any | null>(null);
  const [editedContent, setEditedContent] = useState('');

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore || !communityId) return null;
    return query(
      collection(firestore, 'community_messages', communityId, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(50)
    );
  }, [firestore, communityId]);

  const {
    data: messages,
    isLoading: isLoadingMessages,
    error,
  } = useCollection(messagesQuery);

  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push(`/login?redirect=/community/${communityId}`);
    }
  }, [user, isUserLoading, router, communityId]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages]);
  
  const handleEditOpen = (msg: any) => {
    setEditingMessage(msg);
    setEditedContent(msg.content);
  }

  const handleEditSave = () => {
    if (!firestore || !editingMessage || editedContent.trim() === '') return;

    const messageRef = doc(firestore, 'community_messages', communityId, 'messages', editingMessage.id);
    updateDocumentNonBlocking(messageRef, {
        content: editedContent,
        editedAt: serverTimestamp(),
    });
    setEditingMessage(null);
    setEditedContent('');
  }
  
  const handleDelete = (messageId: string) => {
    if (!firestore) return;
    const messageRef = doc(firestore, 'community_messages', communityId, 'messages', messageId);
    deleteDocumentNonBlocking(messageRef);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user || !userData || message.trim() === '') return;

    const messagesRef = collection(
      firestore,
      'community_messages',
      communityId,
      'messages'
    );
    addDocumentNonBlocking(messagesRef, {
      content: message,
      senderId: user.uid,
      senderUserType: userData.userType || 'student',
      senderName: user.displayName || 'Anonymous',
      senderAvatar: user.photoURL || '',
      createdAt: serverTimestamp(),
    });
    setMessage('');
  };

  if (isUserLoading || isLoadingMessages || isUserDataLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const details = communityDetails[communityId] || { name: 'Community', icon: Users };
  const Icon = details.icon;

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <header className="flex items-center gap-4 border-b p-4">
        <Button asChild variant="ghost" size="icon" className="md:hidden">
            <Link href="/community">
                <ArrowLeft />
            </Link>
        </Button>
        <Icon className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-headline font-bold">{details.name}</h1>
      </header>

      <ScrollArea className="flex-1" viewportRef={viewportRef}>
        <div className="p-4 md:p-6 space-y-6">
          {error && (
            <p className="text-center text-destructive">
              Error loading messages.
            </p>
          )}
          {!messages || messages.length === 0 && !isLoadingMessages && (
            <div className="text-center text-muted-foreground py-12">
              <p>No messages yet. Be the first to start the conversation!</p>
            </div>
          )}
          {messages?.map((msg, index) => {
            const isSender = msg.senderId === user?.uid;
            const isMentor = msg.senderUserType === 'mentor';
            const showAvatarAndName = index === 0 || messages[index - 1]?.senderId !== msg.senderId;

            return (
              <div
                key={msg.id}
                className={cn(
                  'flex items-start gap-3 group',
                  isSender ? 'justify-end' : 'justify-start'
                )}
              >
                {!isSender && (
                  <Link href={`/profile/${msg.senderId}`} className={cn( !showAvatarAndName && 'invisible')}>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={msg.senderAvatar} />
                      <AvatarFallback>
                        {msg.senderName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                )}

                 {isSender && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleEditOpen(msg)}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem
                              onSelect={(e) => e.preventDefault()}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              <span>Delete</span>
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will
                                permanently delete your message.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(msg.id)}
                                className="bg-destructive hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}
                
                <div className={cn('max-w-xs md:max-w-md', isSender ? 'text-right' : 'text-left')}>
                    {showAvatarAndName && !isSender && (
                         <p className="text-xs text-muted-foreground font-semibold mb-1 flex items-center gap-1">
                            <Link href={`/profile/${msg.senderId}`} className="hover:underline">
                                {msg.senderName}
                            </Link>
                            {isMentor && <Star className="h-3 w-3 text-accent-foreground" />}
                         </p>
                    )}
                  <div
                    className={cn(
                      'p-3 rounded-xl',
                      isSender
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : isMentor ? 'bg-accent/20 border border-accent/50 rounded-bl-none' : 'bg-muted rounded-bl-none'
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {msg.editedAt && 'edited · '}
                    {msg.createdAt?.toDate && formatDistanceToNow(msg.createdAt.toDate(), { addSuffix: true })}
                  </p>
                </div>

                 {isSender && (
                   <Link href={`/profile/${user?.uid}`} className={cn( !showAvatarAndName && 'invisible')}>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={user?.photoURL || ''} />
                      <AvatarFallback>
                        {user?.displayName?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                   </Link>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
        
      {/* Edit Message Dialog */}
      <Dialog open={!!editingMessage} onOpenChange={(isOpen) => !isOpen && setEditingMessage(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Edit Message</DialogTitle>
            </DialogHeader>
            <div className="py-4">
                <Label htmlFor="edit-message" className="sr-only">Edit Message</Label>
                <Textarea 
                    id="edit-message"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="min-h-[100px]"
                />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleEditSave}>Save Changes</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <footer className="border-t p-4 bg-background">
        <form onSubmit={handleSendMessage} className="relative">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="pr-12"
            autoComplete="off"
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            disabled={!message.trim()}
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </footer>
    </div>
  );
}

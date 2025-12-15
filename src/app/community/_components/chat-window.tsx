'use client';

import { useState, useRef, useEffect } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { Loader2, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

type Message = {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  senderAvatar: string | null;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  } | null;
};

export function ChatWindow({ communityId, communityName }: { communityId: string; communityName: string }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [input, setInput] = useState('');
  const viewportRef = useRef<HTMLDivElement>(null);

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, `community_messages/${communityId}/messages`), orderBy('createdAt', 'asc'));
  }, [firestore, communityId]);

  const { data: messages, isLoading: isLoadingMessages } = useCollection<Message>(messagesQuery);

  useEffect(() => {
    if (viewportRef.current) {
      setTimeout(() => {
        viewportRef.current!.scrollTop = viewportRef.current!.scrollHeight;
      }, 100);
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || !user || !firestore) return;

    const messagesRef = collection(firestore, `community_messages/${communityId}/messages`);
    
    addDocumentNonBlocking(messagesRef, {
      content: input,
      senderId: user.uid,
      senderName: user.displayName || 'Anonymous',
      senderAvatar: user.photoURL || null,
      createdAt: serverTimestamp(),
    });

    setInput('');
  };

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h2 className="text-xl font-headline font-bold">{communityName}</h2>
      </header>

      <ScrollArea className="flex-1 p-4" viewportRef={viewportRef}>
        {isLoadingMessages ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-6">
            {messages?.map((msg, index) => {
              const isCurrentUser = msg.senderId === user?.uid;
              const prevMsg = index > 0 ? messages[index - 1] : null;
              const showAvatar = !prevMsg || prevMsg.senderId !== msg.senderId;

              return (
                <div key={msg.id} className={cn('flex items-start gap-3', isCurrentUser && 'justify-end')}>
                  {!isCurrentUser && (
                    <Avatar className={cn('h-8 w-8', !showAvatar && 'opacity-0')}>
                      <AvatarImage src={msg.senderAvatar || ''} />
                      <AvatarFallback>{msg.senderName?.charAt(0).toUpperCase() || 'A'}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn('flex flex-col gap-1', isCurrentUser ? 'items-end' : 'items-start')}>
                    {showAvatar && <p className="text-xs text-muted-foreground">{msg.senderName}</p>}
                    <div className={cn('rounded-lg p-3 max-w-xs md:max-w-md', isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    {msg.createdAt && (
                        <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(msg.createdAt.seconds * 1000), { addSuffix: true })}
                        </p>
                    )}
                  </div>
                   {isCurrentUser && (
                    <Avatar className={cn('h-8 w-8', !showAvatar && 'opacity-0')}>
                      <AvatarImage src={msg.senderAvatar || ''} />
                      <AvatarFallback>{msg.senderName?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </ScrollArea>

      <div className="border-t p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative w-full"
        >
          <Input
            placeholder={`Message #${communityName}`}
            className="pr-12"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            disabled={!input.trim()}
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}

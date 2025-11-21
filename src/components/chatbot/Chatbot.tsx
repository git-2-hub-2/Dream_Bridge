'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, Send, X, Loader2, Bot } from 'lucide-react';
import { askChatbot } from '@/ai/flows/chatbot';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        // Using `querySelector` to find the viewport element inside the ScrollArea
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const botResponse = await askChatbot({ history: newMessages });
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: 'model', content: botResponse },
      ]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: 'model',
          content: 'Sorry, I am having trouble connecting. Please try again later.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div
        className={cn(
          'fixed bottom-6 right-6 z-50 transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-full scale-0' : 'translate-x-0 scale-100'
        )}
      >
        <Button
          size="lg"
          className="rounded-full shadow-lg h-16 w-16"
          onClick={() => setIsOpen(true)}
        >
          <Bot className="h-8 w-8" />
          <span className="sr-only">Open Chat</span>
        </Button>
      </div>

      <div
        className={cn(
          'fixed bottom-6 right-6 z-50 transition-all duration-300 ease-in-out w-[calc(100vw-3rem)] max-w-md',
          !isOpen
            ? 'opacity-0 scale-90 translate-y-4 pointer-events-none'
            : 'opacity-100 scale-100 translate-y-0'
        )}
      >
        <Card className="flex flex-col h-[600px] shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>
                  <Bot />
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl font-headline">
                CompassBot
              </CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
              <div className="space-y-6">
                <div className="flex items-end gap-2">
                    <Avatar className="h-8 w-8">
                    <AvatarFallback><Bot/></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg bg-muted p-3 max-w-[80%]">
                    <p className="text-sm">
                        Hi! I'm CompassBot. How can I help you explore your career path today?
                    </p>
                    </div>
                </div>
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-end gap-2',
                      message.role === 'user' && 'justify-end'
                    )}
                  >
                    {message.role === 'model' && (
                       <Avatar className="h-8 w-8">
                         <AvatarFallback><Bot/></AvatarFallback>
                       </Avatar>
                    )}
                    <div
                      className={cn(
                        'rounded-lg p-3 max-w-[80%]',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                       <Avatar className="h-8 w-8">
                         <AvatarFallback>U</AvatarFallback>
                       </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-end gap-2">
                     <Avatar className="h-8 w-8">
                         <AvatarFallback><Bot/></AvatarFallback>
                       </Avatar>
                    <div className="rounded-lg bg-muted p-3">
                      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="border-t pt-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="relative w-full"
            >
              <Input
                placeholder="Ask about a career..."
                className="pr-12"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <Button
                type="submit"
                size="icon"
                variant="ghost"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                disabled={isLoading}
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}

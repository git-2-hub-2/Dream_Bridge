
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  getNextQuizQuestion,
  summarizeAndGenerate,
  type QuizQuestion,
  type DynamicQuizInput,
  type SummarizeInput,
} from '@/ai/flows/dynamic-quiz';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Bot } from 'lucide-react';
import { useUser } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

type Message = {
  role: 'user' | 'model';
  content: string;
};

type DisplayableQuestion = QuizQuestion & {
    role: 'model';
};

type DisplayableAnswer = {
    role: 'user';
    content: string;
};

type ConversationTurn = DisplayableQuestion | DisplayableAnswer;

export default function StartQuizPage() {
  const [conversation, setConversation] = useState<ConversationTurn[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const viewportRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat on new message
  useEffect(() => {
    if (viewportRef.current) {
        viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [conversation]);

  // Fetch initial question on component mount
  useEffect(() => {
    const fetchInitialQuestion = async () => {
      setIsLoading(true);
      try {
        const initialQuestion = await getNextQuizQuestion({ history: [], questionCount: 0 });
        setConversation([{ ...initialQuestion, role: 'model' }]);
      } catch (e: any) {
        setError(e.message || 'Failed to start the quiz. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
        fetchInitialQuestion();
    }
  }, [user]);

  if (isUserLoading) {
    return <div className="flex h-screen items-center justify-center"><Loader2 className="h-16 w-16 animate-spin"/></div>;
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleSendAnswer = async (answer: string) => {
    if (!answer) return;

    const userAnswer: DisplayableAnswer = { role: 'user', content: answer };
    const newConversation = [...conversation, userAnswer];
    setConversation(newConversation);
    setCurrentAnswer('');
    setIsLoading(true);
    setError(null);

    try {
        const history: Message[] = newConversation.map(turn => ({ role: turn.role, content: turn.content }));
        const questionCount = history.filter(m => m.role === 'model').length;

        if ((conversation[conversation.length-1] as DisplayableQuestion).isFinalQuestion) {
            // End of quiz, generate roadmap
            setIsSubmitting(true);
            const roadmapResult = await summarizeAndGenerate({ history });

            if (!roadmapResult || !roadmapResult.careerPaths || roadmapResult.careerPaths.length === 0) {
                throw new Error("The AI model didn't return any career paths. Please try again.");
            }

            const queryString = new URLSearchParams({
                results: JSON.stringify(roadmapResult.careerPaths),
                // We don't need to pass answers anymore as they are saved from the history
            }).toString();

            router.push(`/quiz/results?${queryString}`);

        } else {
            // Fetch next question
            const nextQuestion = await getNextQuizQuestion({ history, questionCount });
            setConversation(prev => [...prev, { ...nextQuestion, role: 'model' }]);
        }

    } catch (e: any) {
        console.error("Quiz flow error:", e);
        setError(e.message || "An unexpected error occurred. Please try again.");
    } finally {
        setIsLoading(false);
        setIsSubmitting(false);
    }
  };

  const currentQuestion = conversation.length > 0 && conversation[conversation.length - 1].role === 'model'
    ? conversation[conversation.length - 1] as DisplayableQuestion
    : null;

  if (isSubmitting) {
     return (
       <div className="py-12 md:py-20 flex flex-col items-center justify-center text-center h-[60vh]">
          <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
          <h2 className="text-2xl font-headline font-semibold">Building Your Dream Bridge...</h2>
          <p className="text-muted-foreground mt-2">Our AI is analyzing your results to connect you with your future.</p>
      </div>
    )
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto flex flex-col h-[80vh]">
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-2"><Bot /> Your Career Counselor</CardTitle>
            <CardDescription>Answer the questions to discover your personalized career roadmap.</CardDescription>
          </CardHeader>
          
          <ScrollArea className="flex-1" viewportRef={viewportRef}>
             <CardContent className="space-y-6 px-6 py-4">
                {conversation.map((turn, index) => (
                    <div
                        key={index}
                        className={cn('flex items-end gap-2', turn.role === 'user' && 'justify-end')}
                    >
                         {turn.role === 'model' && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><Bot/></AvatarFallback>
                            </Avatar>
                        )}
                        <div
                        className={cn(
                            'rounded-lg p-3 max-w-[85%]',
                            turn.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}
                        >
                        <p className="text-sm">{turn.content}</p>
                        </div>
                        {turn.role === 'user' && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
                {isLoading && !isSubmitting && (
                  <div className="flex items-end gap-2">
                     <Avatar className="h-8 w-8"><AvatarFallback><Bot/></AvatarFallback></Avatar>
                    <div className="rounded-lg bg-muted p-3"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
                  </div>
                )}
                {error && (
                    <Alert variant="destructive">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
             </CardContent>
          </ScrollArea>
         
          <CardFooter className="pt-6 border-t">
            {currentQuestion && !isLoading && (
                 <div className="w-full space-y-4">
                    {currentQuestion.options && currentQuestion.options.length > 0 ? (
                        <RadioGroup onValueChange={(val) => handleSendAnswer(val)} value={''} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             {currentQuestion.options.map((option, idx) => (
                                <div key={idx} className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-accent has-[:checked]:bg-accent">
                                    <RadioGroupItem value={option} id={`option-${idx}`} />
                                    <Label htmlFor={`option-${idx}`} className="cursor-pointer flex-1">{option}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    ) : (
                         <form onSubmit={(e) => { e.preventDefault(); handleSendAnswer(currentAnswer); }} className="flex gap-2">
                            <Textarea
                                placeholder="Type your answer here..."
                                value={currentAnswer}
                                onChange={(e) => setCurrentAnswer(e.target.value)}
                                className="flex-1"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendAnswer(currentAnswer);
                                    }
                                }}
                            />
                            <Button type="submit">Send</Button>
                        </form>
                    )}
                 </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

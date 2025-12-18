
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUser, useFirestore, useDoc, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2, Sparkles, Compass, Map, Lightbulb, Plus, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';


export default function QuizPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const [suggestion, setSuggestion] = useState('');
  const [options, setOptions] = useState<string[]>([]);
  const [currentOption, setCurrentOption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const isLoading = isUserLoading || isUserDataLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  const isMentor = userData?.userType === 'mentor';

  const handleAddOption = () => {
      if(currentOption.trim() && !options.includes(currentOption.trim())) {
          setOptions([...options, currentOption.trim()]);
          setCurrentOption('');
      }
  }

  const handleRemoveOption = (optionToRemove: string) => {
      setOptions(options.filter(option => option !== optionToRemove));
  }

  const handleSuggestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user || !suggestion) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please write a suggestion before submitting.",
        });
        return;
    }
    
    setIsSubmitting(true);

    try {
        const suggestionsRef = collection(firestore, 'quiz_suggestions');
        await addDocumentNonBlocking(suggestionsRef, {
            mentorId: user.uid,
            mentorName: user.displayName,
            suggestion: suggestion,
            options: options,
            createdAt: new Date().toISOString(),
        });

        toast({
            title: "Suggestion Submitted!",
            description: "Thank you for your feedback. Our team will review your suggestion.",
        });

        // Reset form state
        setSuggestion('');
        setOptions([]);
        setCurrentOption('');
        setIsDialogOpen(false);
    } catch (error) {
        console.error("Error submitting suggestion:", error);
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "Something went wrong. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto text-center shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-headline">
              Hello, {user?.displayName?.split(' ')[0] || 'Explorer'}!
            </CardTitle>
            <CardDescription className="text-lg md:text-xl text-muted-foreground mt-2">
              {isMentor
                ? "Feel free to take the quiz to understand the student experience."
                : "Let's discover your unique career path."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="max-w-2xl mx-auto mb-8">
              {isMentor
                ? "This quiz helps students discover their strengths. By taking it, you can better understand the types of questions asked and the personalized roadmap they receive."
                : "This short quiz is designed to understand your personality, interests, and strengths. Based on your answers, our AI will generate a personalized roadmap of potential careers that you might love."
              }
            </p>
            {user ? (
                <Button asChild size="lg">
                  <Link href="/quiz/interest">
                    Take the Quiz <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
            ) : (
              <Button asChild size="lg">
                <Link href="/login">
                  Login to Start <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
        
        {isMentor && (
            <section className="mt-16 md:mt-24">
                <Card className="max-w-4xl mx-auto text-center shadow-lg border-primary">
                    <CardHeader>
                        <CardTitle className="text-2xl font-headline flex items-center justify-center gap-2">
                            <Lightbulb className="h-7 w-7 text-primary" />
                            Help Improve the Quiz
                        </CardTitle>
                        <CardDescription>Have an idea for a great quiz question? Share it with us!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="max-w-2xl mx-auto mb-6">
                            Your insights as a mentor are invaluable. If you have a question that you think would help students better understand their interests, aptitudes, or values, please suggest it below.
                        </p>
                         <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                          <DialogTrigger asChild>
                            <Button variant="outline">Suggest a Question</Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-lg">
                            <form onSubmit={handleSuggestionSubmit}>
                              <DialogHeader>
                                <DialogTitle>Suggest a Question</DialogTitle>
                                <DialogDescription>
                                  Your feedback helps us improve the Dream Bridge experience for everyone.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                  <Label htmlFor="suggestion" className="text-left">
                                    Question Suggestion
                                  </Label>
                                  <Textarea
                                    id="suggestion"
                                    value={suggestion}
                                    onChange={(e) => setSuggestion(e.target.value)}
                                    placeholder="e.g., 'When you learn a new board game, do you prefer to read the rules first or jump right in and learn by playing?'"
                                    className="min-h-[100px]"
                                    required
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="option" className="text-left">
                                    Answer Options (for multiple choice)
                                  </Label>
                                  <div className="flex gap-2">
                                    <Input
                                        id="option"
                                        value={currentOption}
                                        onChange={(e) => setCurrentOption(e.target.value)}
                                        placeholder="Type an answer option"
                                    />
                                    <Button type="button" onClick={handleAddOption}>
                                        <Plus className="h-4 w-4" />
                                        <span className="sr-only">Add Option</span>
                                    </Button>
                                  </div>
                                </div>
                                {options.length > 0 && (
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium">Suggested Options:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {options.map(option => (
                                                <Badge key={option} variant="secondary" className="flex items-center gap-1">
                                                    {option}
                                                    <button type="button" onClick={() => handleRemoveOption(option)} className="rounded-full hover:bg-muted-foreground/20">
                                                        <X className="h-3 w-3"/>
                                                        <span className="sr-only">Remove {option}</span>
                                                    </button>
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}
                              </div>
                              <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Submit Suggestion
                                </Button>
                              </DialogFooter>
                            </form>
                          </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>
            </section>
        )}

        {!isMentor && (
          <section className="mt-16 md:mt-24">
              <div className="text-center mb-12">
                   <h2 className="text-3xl font-headline font-bold">Why Take the Quiz?</h2>
                   <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Our quiz is the first step towards a future you're excited about. Here's what you'll gain:</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Sparkles className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Discover Your Passions</h3>
                      <p className="text-muted-foreground mt-2">Uncover hidden interests and strengths you might not have realized you have.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Map className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Get a Personalized Roadmap</h3>
                      <p className="text-muted-foreground mt-2">Receive AI-powered career suggestions that are tailored specifically to you.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Compass className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Explore with Clarity</h3>
                      <p className="text-muted-foreground mt-2">Gain a clear starting point for exploring careers, complete with detailed info and resources.</p>
                  </div>
              </div>
          </section>
        )}

      </div>
    </div>
  );
}


'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { quizQuestions, type QuizOption } from '@/lib/quiz-data';
import { generateRoadmap, type RoadmapInput } from '@/ai/flows/personality-based-roadmap-generation';
import { generateQuizSummary, type QuizSummaryInput } from '@/ai/flows/quiz-summary';
import { collection } from 'firebase/firestore';

type Answer = {
  questionId: string;
  value: string;
  category: QuizOption['category'];
};

const awarenessQuestionIds = Object.keys(quizQuestions).filter(id => quizQuestions[id].section === 'Awareness');

function AwarenessQuizComponent() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const previousAnswers: Answer[] = JSON.parse(searchParams.get('answers') || '[]');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const currentQuestionId = awarenessQuestionIds[currentQuestionIndex];
  const currentQuestion = quizQuestions[currentQuestionId];

  const handleAnswerChange = (questionId: string, option: QuizOption) => {
    setError(null);
    const isMultiSelect = currentQuestion?.isMultiSelect || false;
    
    setAnswers((prev) => {
      const newAnswer: Answer = { questionId, value: option.value, category: option.category };
      if (isMultiSelect) {
         const existingAnswerIndex = prev.findIndex(a => a.questionId === questionId && a.value === option.value);

        if (existingAnswerIndex > -1) {
          return prev.filter((_, index) => index !== existingAnswerIndex);
        } else {
          return [...prev, newAnswer];
        }
      } else {
         const otherAnswersForDifferentQuestions = prev.filter(a => a.questionId !== questionId);
        return [...otherAnswersForDifferentQuestions, newAnswer];
      }
    });
  };

  const handleNext = () => {
    const currentAnswersForQuestion = answers.filter(a => a.questionId === currentQuestion.id);
    if (currentAnswersForQuestion.length === 0) {
      setError('Please select an option.');
      return;
    }
    setError(null);

    if (currentQuestionIndex < awarenessQuestionIds.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    setError(null);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      router.back();
    }
  };

  const handleSubmit = async () => {
    if (!user || !firestore) {
        setError('Could not submit results. User or database not available.');
        return;
    }
    setIsLoading(true);
    
    const allAnswers = [...previousAnswers, ...answers];

    // 1. Save all raw answers to Firestore
    const responsesRef = collection(firestore, 'users', user.uid, 'personality_quiz_responses');
    allAnswers.forEach(answer => {
        addDocumentNonBlocking(responsesRef, {
            userId: user.uid,
            questionId: answer.questionId,
            response: answer.value,
            category: answer.category,
            createdAt: new Date().toISOString(),
        });
    });

    // 2. Prepare data for the AI models
    const organizedAnswers: Record<string, string[]> = {
        interest: [], skill: [], personality: [], learningStyle: [], value: [], aptitude: [], awareness: []
    };

    allAnswers.forEach(answer => {
        if(answer.category && organizedAnswers[answer.category]) {
            organizedAnswers[answer.category].push(answer.value);
        }
    });
    
    const uniqueAnswers = (key: keyof typeof organizedAnswers) => [...new Set(organizedAnswers[key])].join(', ');

    const roadmapInput: RoadmapInput = {
      personalityTraits: uniqueAnswers('personality'),
      interests: uniqueAnswers('interest'),
      skills: uniqueAnswers('skill') + ', ' + uniqueAnswers('aptitude'),
      learningStyle: organizedAnswers.learningStyle?.[0] || 'Visual', 
    };

    const summaryInput: QuizSummaryInput = {
      interests: uniqueAnswers('interest'),
      skills: uniqueAnswers('skill'),
      aptitude: uniqueAnswers('aptitude'),
      personality: uniqueAnswers('personality'),
      values: uniqueAnswers('value'),
    }


    // 3. Call the AI models and navigate to results
    try {
        const [roadmapResult, summaryResult] = await Promise.all([
          generateRoadmap(roadmapInput),
          generateQuizSummary(summaryInput)
        ]);
        
        if (roadmapResult.careerPaths) {
          const queryString = new URLSearchParams({
            results: JSON.stringify(roadmapResult.careerPaths),
            summary: summaryResult.summary,
          }).toString();
          router.push(`/quiz/results?${queryString}`);
        } else {
            setError('Failed to generate roadmap. The AI model did not return a result.');
            setIsLoading(false);
        }
    } catch(e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        setError(`An unexpected error occurred: ${errorMessage}`);
        setIsLoading(false);
    }
  }

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (isLoading) {
      return (
        <div className="py-12 md:py-20">
             <Card className="max-w-3xl mx-auto shadow-lg text-center">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Generating your personalized roadmap...</CardTitle>
                    <CardDescription>Our AI is analyzing your answers. This will just take a moment!</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto" />
                 </CardContent>
             </Card>
        </div>
      )
  }

  if (!currentQuestion) {
      return (
           <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
              <p>Question not found. Please try again.</p>
            </div>
      )
  }

  const progressPercentage = ((currentQuestionIndex + 1) / awarenessQuestionIds.length) * 100;

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
            <div className="text-center mb-4">
              <h1 className="text-3xl font-headline font-bold">Career Awareness Check</h1>
              <p className="text-muted-foreground">Section 5 of 5: Awareness</p>
            </div>
            <Progress value={progressPercentage} className="mb-4" />
            <CardTitle className="text-2xl font-headline">
              {currentQuestion.question}
            </CardTitle>
            {currentQuestion.description && (
              <CardDescription>
                {currentQuestion.description}
              </CardDescription>
            )}
          </CardHeader>
          
          <CardContent className="min-h-[250px]">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {currentQuestion.isMultiSelect ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentQuestion.options.map((option, index) => (
                    <div
                      key={`${option.value}-${index}`}
                      className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent"
                    >
                      <Checkbox
                        id={`${currentQuestion.id}-${option.value}-${index}`}
                        checked={answers.some(a => a.questionId === currentQuestion.id && a.value === option.value)}
                        onCheckedChange={() => handleAnswerChange(currentQuestion.id, option)}
                      />
                      <Label
                        htmlFor={`${currentQuestion.id}-${option.value}-${index}`}
                        className="font-medium cursor-pointer flex-1"
                      >
                        {option.text}
                      </Label>
                    </div>
                  ))}
                </div>
            ) : (
              <RadioGroup 
                  value={answers.find(a => a.questionId === currentQuestion.id)?.value || ''}
                  onValueChange={(value) => {
                    const selectedOption = currentQuestion.options.find(o => o.value === value);
                    if(selectedOption) handleAnswerChange(currentQuestion.id, selectedOption);
                  }}
                  className="space-y-2"
              >
                 {currentQuestion.options.map((option, index) => (
                      <div key={`${option.value}-${index}`} className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                          <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}-${index}`} />
                          <Label htmlFor={`${currentQuestion.id}-${option.value}-${index}`} className="cursor-pointer flex-1">{option.text}</Label>
                      </div>
                 ))}
              </RadioGroup>
            )}
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={handlePrevious}>
              Previous
            </Button>
            <Button type="button" onClick={handleNext} disabled={isLoading}>
              {currentQuestionIndex < awarenessQuestionIds.length - 1 ? 'Next' : 'Finish & See Results'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}


export default function AwarenessQuizPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AwarenessQuizComponent />
        </Suspense>
    )
}


'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
import { generateRoadmap, type RoadmapInput } from '@/ai/flows/personality-based-roadmap-generation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { quizQuestions, type QuizQuestion, type QuizOption } from '@/lib/quiz-data';

type Answer = {
  questionId: string;
  value: string;
  category: QuizOption['category'];
};

export default function StartQuizPage() {
  const [currentQuestionId, setCurrentQuestionId] = useState<string>('start');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [path, setPath] = useState<string[]>(['start']); // To track the user's path for 'previous' functionality
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user, isUserLoading } = useUser();
  const router = useRouter();

  // Redirect if user not logged in
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const currentQuestion = quizQuestions[currentQuestionId];

  const handleAnswerChange = (questionId: string, option: QuizOption) => {
    setError(null);
    const isMultiSelect = currentQuestion?.isMultiSelect || false;
    
    setAnswers((prev) => {
      const newAnswer: Answer = { questionId, value: option.value, category: option.category };
      if (isMultiSelect) {
        const existingAnswersForQuestion = prev.filter(a => a.questionId === questionId);
        const answerExists = existingAnswersForQuestion.some(a => a.value === option.value);

        if (answerExists) {
          // Remove the answer
          return prev.filter(a => !(a.questionId === questionId && a.value === option.value));
        } else {
          // Add the answer
          return [...prev, newAnswer];
        }
      } else {
        // For single-select, remove any previous answer for this question and add the new one
        const otherAnswers = prev.filter(a => a.questionId !== questionId);
        return [...otherAnswers, newAnswer];
      }
    });
  };

  const handleNext = () => {
    if (!currentQuestion) return;

    const currentAnswersForQuestion = answers.filter(a => a.questionId === currentQuestion.id);
    if (currentAnswersForQuestion.length === 0) {
      setError('Please select an option.');
      return;
    }
    setError(null);
    
    // For single-select, the first answer determines the next question
    const determiningAnswer = currentAnswersForQuestion[0];
    const selectedOption = currentQuestion.options.find(o => o.value === determiningAnswer.value);
    
    const nextQuestionId = selectedOption?.nextQuestionId;

    if (nextQuestionId && quizQuestions[nextQuestionId]) {
        setPath(prev => [...prev, nextQuestionId]);
        setCurrentQuestionId(nextQuestionId);
    } else {
      // If there's no next question, we submit.
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    setError(null);
    if (path.length > 1) {
      const newPath = [...path];
      newPath.pop(); // Remove current question
      const previousQuestionId = newPath[newPath.length - 1];
      setPath(newPath);
      setCurrentQuestionId(previousQuestionId);
    }
  };
  
  const handleSubmit = async () => {
    setIsLoading(true);
    
    const organizedAnswers: Record<QuizOption['category'], string[]> = {
        interest: [],
        skill: [],
        personality: [],
        learningStyle: [],
    };

    answers.forEach(answer => {
        if(organizedAnswers[answer.category]) {
            organizedAnswers[answer.category].push(answer.value);
        }
    });

    const roadmapInput: RoadmapInput = {
      personalityTraits: [...new Set(organizedAnswers.personality)].join(', '),
      interests: [...new Set(organizedAnswers.interest)].join(', '),
      skills: [...new Set(organizedAnswers.skill)].join(', '),
      learningStyle: organizedAnswers.learningStyle[0] || 'Visual',
    };

    try {
        const result = await generateRoadmap(roadmapInput);
        if (result.careerPaths) {
          const answersToSave = {
              personalityTraits: [...new Set(organizedAnswers.personality)],
              interests: [...new Set(organizedAnswers.interest)],
              skills: [...new Set(organizedAnswers.skill)],
          };
          const queryString = new URLSearchParams({
            results: JSON.stringify(result.careerPaths),
            answers: JSON.stringify(answersToSave),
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
              <p>Quiz finished or question not found. Please try again.</p>
            </div>
      )
  }

  // To provide a sense of progress, we'll estimate total questions.
  // A typical path is around 8-10 questions. We'll use 10 as an estimate.
  const estimatedTotalQuestions = 8;
  const progressPercentage = Math.min(((path.length) / estimatedTotalQuestions) * 100, 100);
  
  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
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
                    {currentQuestion.options.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent"
                      >
                        <Checkbox
                          id={option.value}
                          checked={answers.some(a => a.questionId === currentQuestion.id && a.value === option.value)}
                          onCheckedChange={() => handleAnswerChange(currentQuestion.id, option)}
                        />
                        <Label
                          htmlFor={option.value}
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
                   {currentQuestion.options.map(option => (
                        <div key={option.value} className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                            <RadioGroupItem value={option.value} id={option.value} />
                            <Label htmlFor={option.value} className="cursor-pointer flex-1">{option.text}</Label>
                        </div>
                   ))}
                </RadioGroup>
              )}
            </CardContent>

            <CardFooter className="flex justify-between">
              {path.length > 1 ? (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              ) : <div></div>}

              <Button type="button" onClick={handleNext}>
                {currentQuestion.options.some(o => o.nextQuestionId) ? 'Next' : 'Finish & See Results'}
              </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}

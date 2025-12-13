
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

type Answers = {
  [key: string]: {
    values: string[];
    category: QuizOption['category'];
    nextQuestionId?: string;
  };
};

export default function StartQuizPage() {
  const [questionHistory, setQuestionHistory] = useState<string[]>([]);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user, isUserLoading } = useUser();
  const router = useRouter();

  // Find and set the initial question on mount
  useEffect(() => {
    const initialQuestion = Object.values(quizQuestions).find(q => q.isInitial);
    if (initialQuestion) {
      setCurrentQuestionId(initialQuestion.id);
      setQuestionHistory([initialQuestion.id]);
    }
  }, []);
  
  // Redirect if user not logged in
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const currentQuestion: QuizQuestion | undefined = currentQuestionId ? quizQuestions[currentQuestionId] : undefined;
  
  const handleAnswerChange = (questionId: string, option: QuizOption) => {
    setError(null);
    setAnswers((prev) => {
      const existingAnswers = prev[questionId]?.values || [];
      const isMultiSelect = currentQuestion?.isMultiSelect || false;
      let newValues: string[];

      if (isMultiSelect) {
        if (existingAnswers.includes(option.value)) {
          newValues = existingAnswers.filter((v) => v !== option.value);
        } else {
          newValues = [...existingAnswers, option.value];
        }
      } else {
        newValues = [option.value];
      }

      return { 
        ...prev, 
        [questionId]: {
          values: newValues,
          category: option.category,
          // For single-select questions, store the next question ID from the selected option
          nextQuestionId: !isMultiSelect ? option.nextQuestionId : undefined,
        }
      };
    });
  };

  const determineNextQuestionId = () => {
    if (!currentQuestion) return null;
    
    const currentAnswer = answers[currentQuestion.id];
    
    // 1. If it's a branching question, use the nextQuestionId from the answer
    if (currentAnswer && currentAnswer.nextQuestionId) {
      return currentAnswer.nextQuestionId;
    }

    // 2. If it's a multi-select, it won't have a nextQuestionId in the option, so we move linearly
    // 3. If it's the last question in a linear sequence, we also move linearly
    const currentIndex = Object.keys(quizQuestions).findIndex(id => id === currentQuestionId);

    // If there is a "next" question in the main list, go to it.
    // This handles the initial linear questions.
    const nextLinearQuestionId = Object.keys(quizQuestions)[currentIndex + 1];
    
    // Stop if we've reached the end of a branch and there's no more linear questions
    const nextLinearQuestion = nextLinearQuestionId ? quizQuestions[nextLinearQuestionId] : undefined;
    if (nextLinearQuestion && !nextLinearQuestion.isInitial && currentQuestion.isInitial) {
        return null;
    }
    
    return nextLinearQuestionId || null;
  };


  const handleNext = () => {
    if (!currentQuestion) return;

    const currentAnswers = answers[currentQuestion.id]?.values || [];
    if (currentAnswers.length === 0) {
      setError('Please select at least one option.');
      return;
    }
    setError(null);
    
    const nextQuestionId = determineNextQuestionId();

    if (nextQuestionId && quizQuestions[nextQuestionId]) {
      setCurrentQuestionId(nextQuestionId);
      setQuestionHistory(prev => [...prev, nextQuestionId]);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    setError(null);
    if (questionHistory.length > 1) {
      const prevHistory = [...questionHistory];
      prevHistory.pop();
      const previousQuestionId = prevHistory[prevHistory.length - 1];
      setQuestionHistory(prevHistory);
      setCurrentQuestionId(previousQuestionId);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    const interests: string[] = [];
    const skills: string[] = [];
    const personalityTraits: string[] = [];
    let learningStyle = 'Visual'; // Default

    for (const questionId in answers) {
        const answer = answers[questionId];
        switch (answer.category) {
            case 'interest':
            case 'domain':
                interests.push(...answer.values);
                break;
            case 'skill':
                skills.push(...answer.values);
                break;
            case 'personality':
                personalityTraits.push(...answer.values);
                break;
            case 'learningStyle':
                learningStyle = answer.values[0] || learningStyle;
                break;
        }
    }

    const roadmapInput: RoadmapInput = {
      personalityTraits: [...new Set(personalityTraits)].join(', '),
      interests: [...new Set(interests)].join(', '),
      skills: [...new Set(skills)].join(', '),
      learningStyle: learningStyle,
    };

    try {
        const result = await generateRoadmap(roadmapInput);
        if (result.careerPaths) {
          const answersToSave = {
              personalityTraits: [...new Set(personalityTraits)],
              interests: [...new Set(interests)],
              skills: [...new Set(skills)],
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
  
  if (isUserLoading || !user || !currentQuestionId) {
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
  
  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
             <Progress value={(questionHistory.length / 6) * 100} className="mb-4" />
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
                          checked={(answers[currentQuestion.id]?.values || []).includes(option.value)}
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
                    value={(answers[currentQuestion.id]?.values || [])[0]}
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
              {questionHistory.length > 1 ? (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              ) : <div></div>}

              <Button type="button" onClick={handleNext}>
                {determineNextQuestionId() === null ? 'Finish & See Results' : 'Next'}
              </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}

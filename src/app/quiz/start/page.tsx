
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
import { quizQuestions, type QuizQuestion } from '@/lib/quiz-data';

type Answers = {
  [key: string]: string[];
};

export default function StartQuizPage() {
  const [currentQuestionKey, setCurrentQuestionKey] = useState<string>('start');
  const [answers, setAnswers] = useState<Answers>({});
  const [history, setHistory] = useState<string[]>([]);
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

  const currentQuestion: QuizQuestion | undefined = quizQuestions[currentQuestionKey];
  const questionIds = Object.keys(quizQuestions);
  const currentStep = history.length;
  // Estimate total steps. This is not perfect in a branching quiz but gives a good idea.
  const totalSteps = 5; 
  const progress = ((currentStep + 1) / totalSteps) * 100;
  
  const handleAnswerChange = (questionId: string, value: string, isMultiSelect: boolean) => {
    setAnswers((prev) => {
      const existingAnswers = prev[questionId] || [];
      if (isMultiSelect) {
        if (existingAnswers.includes(value)) {
          return { ...prev, [questionId]: existingAnswers.filter((v) => v !== value) };
        } else {
          return { ...prev, [questionId]: [...existingAnswers, value] };
        }
      } else {
        return { ...prev, [questionId]: [value] };
      }
    });
  };

  const handleNext = async () => {
    const currentAnswers = answers[currentQuestionKey] || [];
    if (currentAnswers.length === 0) {
      setError('Please select at least one option.');
      return;
    }
    setError(null);
    
    // Determine the next question
    let nextQuestionKey: string | undefined;
    if (currentQuestion?.options.length) {
        if (currentQuestion.isMultiSelect) {
            // For multi-select, we can just take the nextQuestion from the first option as a simple rule.
            nextQuestionKey = currentQuestion.options[0]?.nextQuestion;
        } else {
            // For single-select (radio), find the selected option to determine the next question
            const selectedOption = currentQuestion.options.find(opt => opt.value === currentAnswers[0]);
            nextQuestionKey = selectedOption?.nextQuestion;
        }
    }


    if (!nextQuestionKey) {
        // Find next question in the main sequence if no branching is defined
        const currentIndex = questionIds.indexOf(currentQuestionKey);
        if (currentIndex < questionIds.length -1) {
            nextQuestionKey = questionIds[currentIndex + 1];
        } else {
            nextQuestionKey = 'final-summary'; // End of quiz
        }
    }
    
    if (nextQuestionKey === 'final-summary' || !quizQuestions[nextQuestionKey]) {
      await handleSubmit();
      return;
    }

    setHistory([...history, currentQuestionKey]);
    setCurrentQuestionKey(nextQuestionKey);
  };

  const handlePrevious = () => {
    const lastQuestionKey = history[history.length - 1];
    if (lastQuestionKey) {
      setHistory(history.slice(0, -1));
      setCurrentQuestionKey(lastQuestionKey);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Consolidate answers from all possible branches
    const personalityTraits = answers['personality'] || [];
    const allInterests = [
        ...(answers['start'] || []),
        ...(answers['tech-interest'] || []),
        ...(answers['creative-interest'] || []),
        ...(answers['science-interest'] || []),
        ...(answers['business-interest'] || []),
        ...(answers['community-interest'] || []),
    ];
    const allSkills = [
        ...(answers['tech-focus'] || []),
        ...(answers['tech-skill'] || []),
        ...(answers['creative-focus'] || []),
        ...(answers['creative-skill'] || []),
        ...(answers['science-focus'] || []),
        ...(answers['science-skill'] || []),
        ...(answers['business-focus'] || []),
        ...(answers['business-skill'] || []),
        ...(answers['community-focus'] || []),
        ...(answers['community-skill'] || []),
    ];
    const learningStyle = answers['learning-style']?.[0] || 'Visual';

    const roadmapInput: RoadmapInput = {
      personalityTraits: [...new Set(personalityTraits)].join(', '),
      interests: [...new Set(allInterests)].join(', '),
      skills: [...new Set(allSkills)].join(', '),
      learningStyle: learningStyle,
    };

    try {
        const result = await generateRoadmap(roadmapInput);
        if (result.careerPaths) {
          const answersToSave = {
              personalityTraits,
              interests: [...new Set(allInterests)],
              skills: [...new Set(allSkills)],
              learningStyle,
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
              <p>Quiz question not found. Please try again.</p>
            </div>
      )
  }
  

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
             <Progress value={progress} className="mb-4" />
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
                          checked={(answers[currentQuestionKey] || []).includes(option.value)}
                          onCheckedChange={() => handleAnswerChange(currentQuestionKey, option.value, true)}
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
                    value={(answers[currentQuestionKey] || [])[0]}
                    onValueChange={(value) => handleAnswerChange(currentQuestionKey, value, false)}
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
              {history.length > 0 ? (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              ) : <div></div>}

              <Button type="button" onClick={handleNext}>
                Next
              </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}

    
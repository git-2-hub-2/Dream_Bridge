
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormState } from 'react-dom';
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
import { generatePersonalizedRoadmap, type FormState } from '@/lib/actions';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { quizQuestions } from '@/lib/quiz-data';

const initialState: FormState = {
  message: '',
};

export default function StartQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formState, formAction] = useFormState(
    generatePersonalizedRoadmap,
    initialState
  );

  const { user, isUserLoading } = useUser();
  const router = useRouter();

  // Redirect if user not logged in
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  // Handle successful form submission
  useEffect(() => {
    if (formState.message === 'Success!' && formState.roadmap) {
      const answers = {
        personalityTraits: [], // These would be collected if needed
        skills: [],
        interests: [],
      };
      const queryString = new URLSearchParams({
        results: formState.roadmap,
        answers: JSON.stringify(answers),
      }).toString();
      router.push(`/quiz/results?${queryString}`);
    }
  }, [formState, router]);

  const handleNext = () => {
    if (currentStep < quizQuestions.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / (quizQuestions.length + 1)) * 100;

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
             <Progress value={progress} className="mb-4" />
            {currentQuestion ? (
              <>
                <CardTitle className="text-2xl font-headline">
                  {currentQuestion.question}
                </CardTitle>
                {currentQuestion.description && (
                  <CardDescription>
                    {currentQuestion.description}
                  </CardDescription>
                )}
              </>
            ) : (
                 <CardTitle className="text-2xl font-headline">
                   What's your preferred way of learning?
                 </CardTitle>
            )}
          </CardHeader>
          <form action={formAction}>
            <CardContent className="min-h-[250px]">
              {formState?.issues && (
                <Alert variant="destructive" className="mb-4">
                  <AlertDescription>
                    <ul>
                      {formState.issues.map((issue) => (
                        <li key={issue}>- {issue}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {currentQuestion ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentQuestion.options.map((option) => (
                    <div
                      key={option}
                      className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent"
                    >
                      <Checkbox
                        id={option}
                        name={currentQuestion.id}
                        value={option}
                      />
                      <Label
                        htmlFor={option}
                        className="font-medium cursor-pointer flex-1"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              ) : (
                // Final question for learning style
                <RadioGroup name="learningStyle" className="space-y-2">
                   <div className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                        <RadioGroupItem value="Visual" id="visual" />
                        <Label htmlFor="visual" className="cursor-pointer flex-1">Visual (seeing charts, diagrams, videos)</Label>
                    </div>
                    <div className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                        <RadioGroupItem value="Auditory" id="auditory" />
                        <Label htmlFor="auditory" className="cursor-pointer flex-1">Auditory (listening to lectures, discussions)</Label>
                    </div>
                    <div className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                        <RadioGroupItem value="Reading/Writing" id="reading-writing" />
                        <Label htmlFor="reading-writing" className="cursor-pointer flex-1">Reading/Writing (reading texts, taking notes)</Label>
                    </div>
                    <div className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent">
                        <RadioGroupItem value="Kinesthetic" id="kinesthetic" />
                        <Label htmlFor="kinesthetic" className="cursor-pointer flex-1">Kinesthetic (hands-on projects, interactive exercises)</Label>
                    </div>
                </RadioGroup>
              )}
            </CardContent>

            <CardFooter className="flex justify-between">
              {currentStep > 0 ? (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              ) : <div></div>}

              {currentStep < quizQuestions.length ? (
                <Button type="button" onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button type="submit">Discover My Future</Button>
              )}
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

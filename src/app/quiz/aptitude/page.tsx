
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
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { quizQuestions, type QuizOption } from '@/lib/quiz-data';

type Answer = {
  questionId: string;
  value: string;
  category: QuizOption['category'];
};

const aptitudeQuestionIds = Object.keys(quizQuestions).filter(id => quizQuestions[id].section === 'Aptitude');

export default function AptitudeQuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [error, setError] = useState<string | null>(null);

  const { user, isUserLoading } = useUser();
  const router = useRouter();

  // Redirect if user not logged in
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const currentQuestionId = aptitudeQuestionIds[currentQuestionIndex];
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
          return prev.filter(a => !(a.questionId === questionId && a.value === option.value));
        } else {
          return [...prev, newAnswer];
        }
      } else {
        const otherAnswers = prev.filter(a => a.questionId !== questionId);
        return [...otherAnswers, newAnswer];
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

    if (currentQuestionIndex < aptitudeQuestionIds.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      console.log('Aptitude Quiz Completed:', answers);
      // Navigate to the next transition page
      router.push(`/quiz/next-section?from=Aptitude&to=Personality&next_path=personality`);
    }
  };

  const handlePrevious = () => {
    setError(null);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      // If on the first question, go back to the interest section completion page
      router.back();
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!currentQuestion) {
      return (
           <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
              <p>Question not found. Please try again.</p>
            </div>
      )
  }

  const progressPercentage = ((currentQuestionIndex + 1) / aptitudeQuestionIds.length) * 100;

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
            <div className="text-center mb-4">
              <h1 className="text-3xl font-headline font-bold">Time to test your Aptitude!</h1>
              <p className="text-muted-foreground">Section 2 of 5: Aptitude</p>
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
                  {currentQuestion.options.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-3 rounded-lg border p-4 has-[:checked]:bg-accent"
                    >
                      <Checkbox
                        id={`${currentQuestion.id}-${option.value}`}
                        checked={answers.some(a => a.questionId === currentQuestion.id && a.value === option.value)}
                        onCheckedChange={() => handleAnswerChange(currentQuestion.id, option)}
                      />
                      <Label
                        htmlFor={`${currentQuestion.id}-${option.value}`}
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
                          <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}`} />
                          <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="cursor-pointer flex-1">{option.text}</Label>
                      </div>
                 ))}
              </RadioGroup>
            )}
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={handlePrevious}>
              Previous
            </Button>

            <Button type="button" onClick={handleNext}>
              {currentQuestionIndex < aptitudeQuestionIds.length - 1 ? 'Next' : 'Finish Section'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

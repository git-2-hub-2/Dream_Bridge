
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateRoadmap } from '@/ai/flows/personality-based-roadmap-generation';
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
import { Checkbox } from '@/components/ui/checkbox';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, ArrowLeft } from 'lucide-react';
import { useUser } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const quizSections = [
  {
    id: 'personalityTraits',
    title: 'Lets understand your Core Interests',
    description: 'What kinds of problems do you enjoy solving, even when they’re challenging?(choose a few)',
    type: 'checkbox',
    options: [
      { id: 'technical', label: 'Technical puzzles (coding bugs, algorithms, system optimization)' },
      { id: 'creative', label: 'Creative challenges (designing visuals, storytelling, content creation)' },
      { id: 'strategic', label: 'Strategic planning (business models, market strategies, resource allocation)' },
      { id: 'social', label: 'People-centered issues (community problems, emotional conflicts, social challenges)' },
      { id: 'scientific', label: 'Scientific inquiry (forming hypotheses, running experiments, data analysis)' },
      { id: 'hands-on', label: 'Hands-on, physical tasks (building something, fixing machinery, working with tools)' },
    ],
  },
  {
    id: 'interests',
    title: 'Your Interests',
    description: 'What do you love to do for fun?',
    type: 'checkbox',
    options: [
      { id: 'art', label: 'Drawing, Painting, or Music' },
      { id: 'science', label: 'Exploring nature and doing experiments' },
      { id: 'technology', label: 'Using computers and building gadgets' },
      { id: 'helping', label: 'Helping people or animals' },
      { id: 'building', label: 'Building things with blocks or tools' },
      { id: 'sports', label: 'Playing sports and being active' },
    ],
  },
  {
    id: 'skills',
    title: 'Your Strengths',
    description: 'What are you good at?',
    type: 'checkbox',
    options: [
      { id: 'problem-solving', label: 'Finding solutions to tricky problems' },
      { id: 'communication', label: 'Talking and explaining ideas clearly' },
      { id: 'math', label: 'Working with numbers' },
      { id: 'writing', label: 'Writing stories or reports' },
      { id: 'organizing', label: 'Planning and keeping things tidy' },
      { id: 'listening', label: 'Understanding what others are saying' },
    ],
  },
  {
    id: 'learningStyle',
    title: 'How You Learn',
    description: 'How do you learn best? (Choose one)',
    type: 'radio',
    options: [
      { id: 'visual', label: 'I learn best by seeing (pictures, charts).' },
      { id: 'auditory', label: 'I learn best by hearing (listening, talking).' },
      { id: 'kinesthetic', label: 'I learn best by doing (hands-on activities).' },
      { id: 'reading-writing', label: 'I learn best by reading and writing.' },
    ],
  },
];

export default function StartQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
     return <div className="flex h-screen items-center justify-center"><Loader2 className="h-16 w-16 animate-spin"/></div>
  }

  if (!user) {
    router.push('/login');
    return null; // or a loading indicator
  }

  const handleCheckboxChange = (sectionId: string, optionLabel: string, checked: boolean) => {
    setAnswers(prev => {
      const currentAnswers = prev[sectionId] || [];
      if (checked) {
        return { ...prev, [sectionId]: [...currentAnswers, optionLabel] };
      } else {
        return { ...prev, [sectionId]: currentAnswers.filter(a => a !== optionLabel) };
      }
    });
  };

  const handleRadioChange = (sectionId: string, optionLabel: string) => {
    setAnswers(prev => ({ ...prev, [sectionId]: [optionLabel] }));
  };

  const handleNext = () => {
    if (currentStep < quizSections.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateRoadmap({
        personalityTraits: answers.personalityTraits?.join(', ') || '',
        interests: answers.interests?.join(', ') || '',
        skills: answers.skills?.join(', ') || '',
        learningStyle: answers.learningStyle?.[0] || '',
      });

      if (!result.careerPaths || result.careerPaths.length === 0) {
        throw new Error("The AI model didn't return any career paths. Please try again.");
      }

      const queryString = new URLSearchParams({
        results: JSON.stringify(result.careerPaths),
        answers: JSON.stringify(answers), // Pass answers for saving
      }).toString();

      router.push(`/quiz/results?${queryString}`);
    } catch (e: any) {
      console.error("Failed to generate roadmap:", e);
      setError(e.message || "An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };
  
  const currentSection = quizSections[currentStep];
  const progress = ((currentStep + 1) / quizSections.length) * 100;

  if (isLoading) {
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
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-2xl font-headline">{currentSection.title}</CardTitle>
            <CardDescription>{currentSection.description}</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[250px]">
            {error && (
                <Alert variant="destructive" className="mb-4">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <fieldset className="space-y-4">
              {currentSection.type === 'checkbox' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentSection.options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-accent has-[:checked]:bg-accent">
                      <Checkbox
                        id={`${currentSection.id}-${option.id}`}
                        onCheckedChange={(checked) => handleCheckboxChange(currentSection.id, option.label, !!checked)}
                        checked={answers[currentSection.id]?.includes(option.label)}
                      />
                      <Label htmlFor={`${currentSection.id}-${option.id}`} className="cursor-pointer flex-1">{option.label}</Label>
                    </div>
                  ))}
                </div>
              )}
              {currentSection.type === 'radio' && (
                 <RadioGroup
                    onValueChange={(value) => handleRadioChange(currentSection.id, value)}
                    value={answers[currentSection.id]?.[0]}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {currentSection.options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-accent has-[:checked]:bg-accent">
                       <RadioGroupItem value={option.label} id={`${currentSection.id}-${option.id}`} />
                      <Label htmlFor={`${currentSection.id}-${option.id}`} className="cursor-pointer flex-1">{option.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </fieldset>
          </CardContent>
          <CardFooter className="flex justify-between gap-4">
             {currentStep > 0 && (
                <Button onClick={handlePrevious} variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                </Button>
            )}
            <div className="flex-grow">
                {currentStep < quizSections.length - 1 ? (
                <Button onClick={handleNext} className="w-full">Next</Button>
                ) : (
                <Button onClick={handleSubmit} className="w-full" disabled={isLoading}>
                    <Sparkles className="mr-2 h-4 w-4" /> {isLoading ? 'Generating...' : 'Discover My Future'}
                </Button>
                )}
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

    
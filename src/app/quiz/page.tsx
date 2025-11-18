'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import {
  generatePersonalizedRoadmap,
  type FormState,
} from '@/lib/actions';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const personalityTraits = [
  { id: 'creative', label: 'I like to imagine and create new things.' },
  { id: 'analytical', label: 'I enjoy solving puzzles and thinking logically.' },
  { id: 'collaborative', label: 'I have the most fun working in a team.' },
  { id: 'independent', label: 'I prefer to work on my own projects.' },
  { id: 'leader', label: 'I like being in charge and guiding others.' },
  { id: 'detail-oriented', label: 'I pay close attention to the small details.' },
];

const interests = [
  { id: 'art', label: 'Drawing, Painting, or Music' },
  { id: 'science', label: 'Exploring nature and doing experiments' },
  { id: 'technology', label: 'Using computers and building gadgets' },
  { id: 'helping', label: 'Helping people or animals' },
  { id: 'building', label: 'Building things with blocks or tools' },
  { id: 'sports', label: 'Playing sports and being active' },
];

const skills = [
  { id: 'problem-solving', label: 'Finding solutions to tricky problems' },
  { id: 'communication', label: 'Talking and explaining ideas clearly' },
  { id: 'math', label: 'Working with numbers' },
  { id: 'writing', label: 'Writing stories or reports' },
  { id: 'organizing', label: 'Planning and keeping things tidy' },
  { id: 'listening', label: 'Understanding what others are saying' },
];

const learningStyles = [
  { id: 'visual', label: 'I learn best by seeing (pictures, charts).' },
  { id: 'auditory', label: 'I learn best by hearing (listening, talking).' },
  { id: 'kinesthetic', label: 'I learn best by doing (hands-on activities).' },
  { id: 'reading-writing', label: 'I learn best by reading and writing.' },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Your Roadmap...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Discover My Future
        </>
      )}
    </Button>
  );
}

export default function QuizPage() {
  const { toast } = useToast();
  const initialState: FormState = { message: '' };
  const [state, formAction] = useActionState(
    generatePersonalizedRoadmap,
    initialState
  );

  useEffect(() => {
    if (state.message && state.message !== 'Success!' && !state.roadmap) {
      toast({
        variant: 'destructive',
        title: 'Oops! Something went wrong.',
        description: state.issues ? state.issues.join(', ') : state.message,
      });
    }
  }, [state, toast]);


  if (state.message === 'Success!' && state.roadmap) {
    return (
        <div className="py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <Card className="max-w-4xl mx-auto shadow-2xl">
                    <CardHeader className="text-center">
                        <Sparkles className="mx-auto h-12 w-12 text-accent" />
                        <CardTitle className="text-3xl font-headline mt-4">Your Personalized Career Roadmap</CardTitle>
                        <CardDescription>Based on your unique personality and interests, here are some paths you might enjoy exploring!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: state.roadmap.replace(/\n/g, '<br />') }} />
                    </CardContent>
                    <CardFooter className="flex-col gap-4">
                        <p className="text-sm text-muted-foreground">This is just a starting point. The most important thing is to stay curious and keep learning!</p>
                        <Button onClick={() => window.location.reload()} variant="outline">Take the Quiz Again</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">
              Discover Your Career Path
            </CardTitle>
            <CardDescription>
              Answer these questions to help us understand you better. There are
              no wrong answers!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-8">
              {state.issues && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    Please fix the following issues:
                    <ul className="list-disc pl-5 mt-2">
                      {state.issues.map((issue, i) => <li key={i}>{issue}</li>)}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {/* Personality Traits */}
              <fieldset className="space-y-4">
                <legend className="text-xl font-semibold font-headline">About You</legend>
                <p className="text-muted-foreground">Which of these sound most like you? (Choose a few)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {personalityTraits.map((trait) => (
                    <div key={trait.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`trait-${trait.id}`}
                        name="personalityTraits"
                        value={trait.label}
                      />
                      <Label htmlFor={`trait-${trait.id}`}>{trait.label}</Label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Interests */}
              <fieldset className="space-y-4">
                <legend className="text-xl font-semibold font-headline">Your Interests</legend>
                <p className="text-muted-foreground">What do you love to do for fun?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {interests.map((interest) => (
                    <div key={interest.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`interest-${interest.id}`}
                        name="interests"
                        value={interest.label}
                      />
                      <Label htmlFor={`interest-${interest.id}`}>{interest.label}</Label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Skills */}
              <fieldset className="space-y-4">
                <legend className="text-xl font-semibold font-headline">Your Strengths</legend>
                <p className="text-muted-foreground">What are you good at?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`skill-${skill.id}`}
                        name="skills"
                        value={skill.label}
                      />
                      <Label htmlFor={`skill-${skill.id}`}>{skill.label}</Label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Learning Style */}
              <fieldset className="space-y-4">
                <legend className="text-xl font-semibold font-headline">How You Learn</legend>
                <p className="text-muted-foreground">How do you learn best? (Choose one)</p>
                <RadioGroup name="learningStyle">
                  {learningStyles.map((style) => (
                    <div key={style.id} className="flex items-center space-x-2">
                      <RadioGroupItem
                        value={style.label}
                        id={`style-${style.id}`}
                      />
                      <Label htmlFor={`style-${style.id}`}>{style.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </fieldset>

              <CardFooter className="p-0 pt-8">
                <SubmitButton />
              </CardFooter>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

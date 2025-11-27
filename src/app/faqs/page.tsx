
'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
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
import { HelpCircle, Loader2 } from 'lucide-react';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const faqs = [
  {
    question: 'What is CareerCompass?',
    answer:
      'CareerCompass is an AI-powered platform designed to help early-school students discover their passions and explore potential career paths. We use a personality quiz to generate a personalized career roadmap.',
  },
  {
    question: 'Is the personality quiz free?',
    answer:
      'Yes, the personality quiz is completely free to take. Our goal is to make career guidance accessible to everyone.',
  },
  {
    question: 'How does the AI generate my career roadmap?',
    answer:
      "Our AI analyzes your answers from the quiz, considering your personality traits, interests, and skills. It then matches this profile against a large database of careers to suggest paths that align with your unique strengths.",
  },
  {
    question: 'Who is this platform for?',
    answer:
      'CareerCompass is primarily designed for early to high school students. However, it can also be a useful tool for teachers, school counselors, and even parents who want to support their children in their career discovery journey.',
  },
  {
    question: 'Can I change my answers on the quiz?',
    answer:
      'You can retake the quiz at any time! We encourage you to do so every year or so, as your interests and skills may change over time. Your dashboard will save your previous roadmaps.',
  },
  {
    question: 'What kind of information can I find on the career pages?',
    answer:
      'Each career page provides a detailed overview, including average salary, job growth projections, the day-to-day reality of the job, key skills required, and curated learning resources to help you get started.',
  },
  {
    question: 'How does the Community feature work?',
    answer:
      'The Community page allows you to connect with peers who have similar interests and with professional mentors who can offer guidance. You can join community groups based on subjects or career fields.',
  },
  {
    question: "Is my data private?",
    answer:
      'Yes, your privacy is a top priority. All your personal data and quiz results are securely stored and are only accessible by you. We do not share your personal information with third parties.',
  },
   {
    question: 'What if I don’t like the careers suggested to me?',
    answer:
      'That’s perfectly okay! The career roadmap is a starting point, not a final destination. Use it as a tool for exploration. You can browse all available careers in the "Careers" section and use the Learning Library to explore any topic that sparks your interest.',
  },
  {
    question: 'How can I become a mentor on the platform?',
    answer:
      'We are thrilled you want to help the next generation! Please use the "Contact Us" page to send us a message with your professional background, and our team will get in touch with you.',
  },
];

export default function FaqsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !name || !email || !question) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields before submitting.",
        });
        return;
    }
    
    setIsLoading(true);

    try {
        const questionsRef = collection(firestore, 'user_questions');
        await addDocumentNonBlocking(questionsRef, {
            name,
            email,
            question,
            createdAt: new Date().toISOString(),
        });

        toast({
            title: "Question Submitted!",
            description: "Thank you for your question. Our team will get back to you shortly.",
        });

        // Reset form and close dialog
        setName('');
        setEmail('');
        setQuestion('');
        setIsDialogOpen(false);
    } catch (error) {
        console.error("Error submitting question:", error);
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "Something went wrong. Please try again.",
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Have a question? We've got answers. If you can't find what you're
          looking for, feel free to ask.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-headline font-semibold">Still have questions?</h2>
        <p className="text-muted-foreground mt-2 mb-6">
          Can't find the answer you're looking for? Please don't hesitate to
          reach out to us.
        </p>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <HelpCircle className="mr-2 h-5 w-5" /> Ask a Question
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Ask a New Question</DialogTitle>
                <DialogDescription>
                  Fill out the form below, and our team will get back to you as soon as
                  possible.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label htmlFor="question" className="text-right pt-2">
                    Question
                  </Label>
                  <Textarea
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="What would you like to know?"
                    className="col-span-3 min-h-[100px]"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Submit Question
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

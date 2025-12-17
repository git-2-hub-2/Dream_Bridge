
'use server';
/**
 * @fileOverview Generates a personalized summary based on quiz answers.
 *
 * - generateQuizSummary - A function that generates the summary.
 * - QuizSummaryInput - The input type for the function.
 * - QuizSummaryOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const QuizSummaryInputSchema = z.object({
  interests: z.string().describe("A comma-separated list of the user's interests."),
  skills: z.string().describe("A comma-separated list of the user's self-identified skills."),
  aptitude: z.string().describe("A comma-separated list of the user's demonstrated aptitudes."),
  personality: z.string().describe("A comma-separated list of the user's personality traits."),
  values: z.string().describe("A comma-separated list of the user's work-related values."),
});
export type QuizSummaryInput = z.infer<typeof QuizSummaryInputSchema>;

export const QuizSummaryOutputSchema = z.object({
  summary: z.string().describe('A 3-4 sentence narrative summarizing the user\'s quiz results in an encouraging and insightful tone.'),
});
export type QuizSummaryOutput = z.infer<typeof QuizSummaryOutputSchema>;

export async function generateQuizSummary(input: QuizSummaryInput): Promise<QuizSummaryOutput> {
  return quizSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'quizSummaryPrompt',
  input: { schema: QuizSummaryInputSchema },
  output: { schema: QuizSummaryOutputSchema },
  prompt: `You are an encouraging and insightful career guidance counselor.
  
  A student has just completed a five-part quiz. Based on their answers below, write a short, positive, and narrative summary (3-4 sentences) that highlights their key traits and connects them. Do not just list the traits, but weave them into a coherent paragraph. Start by acknowledging their results.
  
  For example, if they are creative, like building, and value impact, you might say: "Your results show that you're a natural builder with a creative spark! You seem to enjoy tackling challenges and prefer to work in environments where you can make a real impact. This combination of hands-on skill and a desire to help others is a powerful one."

  Use a friendly and encouraging tone.

  User's Quiz Results:
  - Interests: {{{interests}}}
  - Skills & Aptitudes: {{{skills}}}, {{{aptitude}}}
  - Personality: {{{personality}}}
  - Values: {{{values}}}
  
  Now, generate the summary.`,
});

const quizSummaryFlow = ai.defineFlow(
  {
    name: 'quizSummaryFlow',
    inputSchema: QuizSummaryInputSchema,
    outputSchema: QuizSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

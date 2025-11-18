'use server';

/**
 * @fileOverview Generates a personalized career roadmap based on a personality quiz.
 *
 * - generateRoadmap - A function that generates the career roadmap.
 * - RoadmapInput - The input type for the generateRoadmap function.
 * - RoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoadmapInputSchema = z.object({
  personalityTraits: z
    .string()
    .describe(
      'A comma separated list of personality traits derived from the personality quiz.'
    ),
  interests: z.string().describe('A comma separated list of the student interests.'),
  skills: z.string().describe('A comma separated list of the student skills.'),
  learningStyle: z.string().describe('The preferred learning style of the student.'),
});
export type RoadmapInput = z.infer<typeof RoadmapInputSchema>;

const RoadmapOutputSchema = z.object({
  careerRoadmap: z.string().describe('The generated career roadmap.'),
});
export type RoadmapOutput = z.infer<typeof RoadmapOutputSchema>;

export async function generateRoadmap(input: RoadmapInput): Promise<RoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roadmapGeneratorPrompt',
  input: {schema: RoadmapInputSchema},
  output: {schema: RoadmapOutputSchema},
  prompt: `You are a career guidance counselor specializing in helping early school students discover potential career paths.

  Based on the following information about the student, generate a personalized career roadmap that includes potential career paths aligned with their interests, strengths, and learning style.

  Personality Traits: {{{personalityTraits}}}
  Interests: {{{interests}}}
  Skills: {{{skills}}}
  Learning Style: {{{learningStyle}}}

  Career Roadmap:`,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: RoadmapInputSchema,
    outputSchema: RoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

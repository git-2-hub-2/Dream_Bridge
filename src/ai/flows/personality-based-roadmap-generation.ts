
'use server';

/**
 * @fileOverview Generates a personalized career roadmap based on a personality quiz.
 *
 * - generateRoadmap - A function that generates the career roadmap.
 * - RoadmapInput - The input type for the generateRoadmap function.
 * - RoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { careerTreeData } from '@/lib/career-tree-data';

// Flatten the career tree to get a simple list of available careers
const availableCareers = careerTreeData.flatMap(category => 
    category.careers.map(career => ({
        slug: career.slug,
        title: career.title,
    }))
);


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

const CareerPathSchema = z.object({
  slug: z.string().describe('A URL-friendly slug for the career path, e.g., "software-engineer".'),
  title: z.string().describe('The title of the career path, e.g., "Software Engineer".'),
  description: z.string().describe('A short, one-sentence description of the career path.'),
});

const RoadmapOutputSchema = z.object({
  careerPaths: z.array(CareerPathSchema).describe('An array of 3-5 recommended career paths based on the user\'s input.'),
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

  Based on the following information about the student, generate a personalized career roadmap that includes 3-5 potential career paths aligned with their interests, strengths, and learning style.

  CRITICAL: You MUST choose careers exclusively from the following list of available career paths. Do not invent new ones.
  Available Careers:
  ${availableCareers.map(c => `- ${c.title} (slug: ${c.slug})`).join('\n')}

  For each recommended career path, you must provide the exact title, the exact URL-friendly slug from the list, and a brief one-sentence description of why it fits the student.

  Student's Information:
  - Personality Traits: {{{personalityTraits}}}
  - Interests: {{{interests}}}
  - Skills: {{{skills}}}
  - Learning Style: {{{learningStyle}}}

  Respond with a JSON object containing a "careerPaths" array. Ensure the 'slug' and 'title' in your response exactly match an entry from the provided list.`,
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

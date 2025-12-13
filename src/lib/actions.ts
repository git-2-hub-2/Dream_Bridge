
'use server';

import { z } from 'zod';
import { generateRoadmap, type RoadmapInput } from '@/ai/flows/personality-based-roadmap-generation';

const quizSchema = z.object({
  personalityTraits: z.array(z.string()).optional(),
  interests: z.array(z.string()).min(1, 'Please select at least one interest.'),
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),
  learningStyle: z.string().min(1, 'Please select your learning style.'),
});

export type FormState = {
  message: string;
  roadmap?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function generatePersonalizedRoadmap(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = {
    // These keys now match the names from the new branching quiz structure
    interests: data.getAll('interests'),
    skills: data.getAll('skills'),
    personalityTraits: data.getAll('personalityTraits'),
    learningStyle: data.get('learningStyle'),
  };

  const parsed = quizSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: 'Failed to generate roadmap. Please check your selections.',
      issues,
    };
  }

  try {
    const roadmapInput: RoadmapInput = {
      personalityTraits: parsed.data.personalityTraits?.join(', ') || '',
      interests: parsed.data.interests.join(', '),
      skills: parsed.data.skills.join(', '),
      learningStyle: parsed.data.learningStyle,
    };
    
    const result = await generateRoadmap(roadmapInput);
    
    if (result.careerPaths) {
      return {
        message: 'Success!',
        roadmap: JSON.stringify(result.careerPaths)
      };
    } else {
        return { message: 'Failed to generate roadmap. The AI model did not return a result.' };
    }

  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      message: `An unexpected error occurred: ${errorMessage}`,
    };
  }
}

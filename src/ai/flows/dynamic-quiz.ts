
'use server';
/**
 * @fileOverview A dynamic, conversational quiz for career path discovery.
 *
 * This file contains two main flows:
 * - `dynamicQuizFlow`: Generates the next question in a conversational quiz, adapting to the user's previous answers.
 * - `summarizeQuizAndGenerateRoadmapFlow`: Takes the complete conversation history from the quiz, synthesizes the user's profile, and then calls the roadmap generation flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
  generateRoadmap,
  type RoadmapOutput,
} from './personality-based-roadmap-generation';

// Schema for a single message in the conversation
const QuizMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

// Input schema for the dynamic question generator
const DynamicQuizInputSchema = z.object({
  history: z.array(QuizMessageSchema).describe("The history of the conversation so far."),
  questionCount: z.number().describe("The number of questions asked so far.")
});
export type DynamicQuizInput = z.infer<typeof DynamicQuizInputSchema>;

// Output schema for a single quiz question
const QuizQuestionSchema = z.object({
  question: z.string().describe('The next question to ask the user.'),
  options: z.array(z.string()).optional().describe('A list of multiple-choice options, if applicable.'),
  isFinalQuestion: z.boolean().describe('Set to true if you have gathered enough information to create a roadmap (aim for 5-7 questions).'),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;


/**
 * Generates the next question in a dynamic, conversational quiz.
 */
const dynamicQuizFlow = ai.defineFlow(
  {
    name: 'dynamicQuizFlow',
    inputSchema: DynamicQuizInputSchema,
    outputSchema: QuizQuestionSchema,
  },
  async ({ history, questionCount }) => {
    const prompt = `You are a friendly and insightful career counselor AI. Your goal is to understand a young student's personality, interests, and skills by asking a series of conversational questions.

Your task is to generate the *next* question to ask, based on the conversation history.

- Ask one question at a time.
- The questions should be engaging and easy for a student to answer.
- Your first question should be broad, like "What subjects in school do you enjoy the most, and which ones do you find challenging?"
- Based on the user's answer, ask a follow-up question that digs deeper. For example, if they say they like 'Art', you could ask what kind of art they enjoy. If they like 'Science', ask what topics in science are most interesting.
- **Important**: Ensure your questions explore a wide variety of domains beyond typical academic subjects. Ask about interests in areas like sports, creative arts, hands-on building, community service, government or public sector work, entrepreneurship, and technology.
- Provide 4-6 multiple-choice options if it makes sense for the question, otherwise, expect a free-form text answer.
- After you have asked around 5-7 questions and feel you have a good understanding of the user, set "isFinalQuestion" to true. Do not ask more than 7 questions.

Current Question Number: ${questionCount + 1}`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      history: history,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: QuizQuestionSchema,
      },
    });

    return llmResponse.output() || { question: "An error occurred.", isFinalQuestion: true };
  }
);

export async function getNextQuizQuestion(input: DynamicQuizInput): Promise<QuizQuestion> {
    return dynamicQuizFlow(input);
}


// Defines the input for the summarization flow
const SummarizeInputSchema = z.object({
  history: z.array(QuizMessageSchema),
});
export type SummarizeInput = z.infer<typeof SummarizeInputSchema>;

// Define the input schema for the roadmap generation flow, which is what the summarizer will produce.
const RoadmapInputZodSchema = z.object({
  personalityTraits: z
    .string()
    .describe(
      'A comma separated list of personality traits derived from the personality quiz.'
    ),
  interests: z.string().describe('A comma separated list of the student interests.'),
  skills: z.string().describe('A comma separated list of the student skills.'),
  learningStyle: z.string().describe('The preferred learning style of the student.'),
});


/**
 * Summarizes the quiz conversation and generates a career roadmap.
 */
const summarizeQuizAndGenerateRoadmapFlow = ai.defineFlow(
  {
    name: 'summarizeQuizAndGenerateRoadmapFlow',
    inputSchema: SummarizeInputSchema,
    outputSchema: z.custom<RoadmapOutput>(),
  },
  async ({ history }) => {
    // Step 1: Summarize the conversation into the format needed by the roadmap generator.
    const summaryPrompt = `A student has just completed a career discovery quiz. Based on the following conversation history, your task is to synthesize their answers into a structured summary. Extract their personality traits, interests, skills, and preferred learning style.

Conversation History:
${history.map(m => `${m.role}: ${m.content}`).join('\n')}

Based on this conversation, extract the required information. Infer the learning style if not explicitly stated.`;

    const summaryResponse = await ai.generate({
      prompt: summaryPrompt,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: RoadmapInputZodSchema,
      },
    });

    const summarizedInput = summaryResponse.output();
    if (!summarizedInput) {
        throw new Error("Failed to summarize quiz answers.");
    }
    
    // Step 2: Call the original roadmap generation flow with the summarized input.
    return await generateRoadmap(summarizedInput);
  }
);

export async function summarizeAndGenerate(input: SummarizeInput): Promise<RoadmapOutput> {
    return summarizeQuizAndGenerateRoadmapFlow(input);
}

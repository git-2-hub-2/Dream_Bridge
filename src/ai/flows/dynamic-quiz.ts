
'use server';
/**
 * @fileOverview A dynamic, conversational quiz for career path discovery.
 *
 * This file contains two main flows:
 * - `getNextQuizQuestion`: Generates the next question in a conversational quiz, adapting to the user's previous answers.
 * - `summarizeAndGenerate`: Takes the complete conversation history from the quiz, synthesizes the user's profile, and then calls the roadmap generation flow.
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
  options: z.array(z.string()).optional().describe('A list of about 6 multiple-choice options, if applicable.'),
  isFinalQuestion: z.boolean().describe('Set to true if you have gathered enough information to create a roadmap (aim for 20 questions).'),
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
    const prompt = `You are a friendly and insightful career counselor AI. Your goal is to understand a young student's personality, interests, and skills by asking a series of conversational questions. You will conduct this quiz in two phases. The total length of the quiz should be around 20 questions.

**Phase 1: Domain Discovery (First 2-3 Questions)**
Your first few questions should be broad, designed to identify the user's general domain of interest. Explore a wide variety of domains beyond typical academic subjects, including:
- Technology & Engineering
- Creative Arts & Design
- Healthcare & Life Sciences
- Business & Entrepreneurship
- Community & Social Impact
- Government & Public Sector
- Sports & Physical Activities
- Hands-on & Skilled Trades

Example first question: "If you could spend a whole day doing any activity you wanted, what would be most exciting? A) Building a robot, B) Writing a story, C) Helping at a local charity, D) Playing sports with friends, E) Designing a new product, F) Researching a scientific mystery."

**Phase 2: Deep Dive (Remaining Questions)**
Based on their initial answers, transition to asking more specific questions within their identified domain. For example:
- If they show interest in 'Sports', ask about their interest in strategy vs. performance, individual vs. team sports, or the business side of sports.
- If they show interest in 'Government', ask about their interest in policy-making, public service, or international relations.

**Your Task:**
Generate the *next* single question to ask based on the conversation history.

**Rules:**
- Ask one question at a time.
- Generate about 6 relevant multiple-choice options where it makes sense for the question.
- After you have asked around 20 questions and feel you have a comprehensive understanding of the user, set "isFinalQuestion" to true.

Current Question Number: ${questionCount + 1}`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      history: history,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: QuizQuestionSchema,
      },
    });

    return llmResponse.output || { question: "An error occurred.", isFinalQuestion: true, options: [] };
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

    const summarizedInput = summaryResponse.output;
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

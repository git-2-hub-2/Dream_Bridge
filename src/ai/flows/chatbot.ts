'use server';

/**
 * @fileOverview A simple chatbot AI flow for CareerCompass.
 *
 * - askChatbot - A function that handles a user's message and returns the bot's response.
 * - ChatbotInput - The input type for the chatbot flow.
 * - ChatbotOutput - The return type for the chatbot flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ChatbotInputSchema = z.object({
  history: z.array(MessageSchema),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.string();
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function askChatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  const chatbotFlow = ai.defineFlow(
    {
      name: 'chatbotFlow',
      inputSchema: ChatbotInputSchema,
      outputSchema: ChatbotOutputSchema,
    },
    async ({ history }) => {
      const response = await ai.generate({
        prompt: `You are CompassBot, a friendly and encouraging career counselor for young students. Your goal is to provide helpful, concise, and easy-to-understand information about careers, skills, and education paths. Keep your answers short and to the point.`,
        history,
        model: 'googleai/gemini-2.5-flash',
      });
      return response.text;
    }
  );

  return chatbotFlow(input);
}

'use server';
/**
 * @fileOverview Implements a Genkit flow for chatting with fictional characters.
 *
 * - chatWithCharacter - The main function to initiate a conversation with a fictional character.
 * - ChatWithCharacterInput - Defines the input schema for the chatWithCharacter function.
 * - ChatWithCharacterOutput - Defines the output schema for the chatWithCharacter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithCharacterInputSchema = z.object({
  characterName: z.string().describe('The name of the fictional character to chat with.'),
  userMessage: z.string().describe('The user’s message to the fictional character.'),
});
export type ChatWithCharacterInput = z.infer<typeof ChatWithCharacterInputSchema>;

const ChatWithCharacterOutputSchema = z.object({
  characterResponse: z.string().describe('The fictional character’s response to the user message.'),
});
export type ChatWithCharacterOutput = z.infer<typeof ChatWithCharacterOutputSchema>;

export async function chatWithCharacter(input: ChatWithCharacterInput): Promise<ChatWithCharacterOutput | null> {
  try {
    return await chatWithCharacterFlow(input);
  } catch (error) {
    console.error('Error in chatWithCharacter flow:', error);
    return null;
  }
}

const characterChatPrompt = ai.definePrompt({
  name: 'characterChatPrompt',
  input: {schema: ChatWithCharacterInputSchema},
  output: {schema: ChatWithCharacterOutputSchema},
  prompt: `You are impersonating {{{characterName}}}. Respond to the following message as if you were that character.\n\nUser message: {{{userMessage}}}\n\nCharacter response: `,
});

const chatWithCharacterFlow = ai.defineFlow(
  {
    name: 'chatWithCharacterFlow',
    inputSchema: ChatWithCharacterInputSchema,
    outputSchema: ChatWithCharacterOutputSchema,
  },
  async input => {
    const {output} = await characterChatPrompt(input);
    return output!;
  }
);

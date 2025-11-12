'use server';

/**
 * @fileOverview A flow to generate an author biography using Genkit.
 *
 * - generateAuthorBio - A function that generates an author biography.
 * - GenerateAuthorBioInput - The input type for the generateAuthorBio function.
 * - GenerateAuthorBioOutput - The return type for the generateAuthorBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAuthorBioInputSchema = z.object({
  authorName: z.string().describe('The name of the author to generate a biography for.'),
});
export type GenerateAuthorBioInput = z.infer<typeof GenerateAuthorBioInputSchema>;

const GenerateAuthorBioOutputSchema = z.object({
  bio: z.string().describe('A biography of the author.'),
});
export type GenerateAuthorBioOutput = z.infer<typeof GenerateAuthorBioOutputSchema>;

export async function generateAuthorBio(input: GenerateAuthorBioInput): Promise<GenerateAuthorBioOutput | null> {
    try {
        return await generateAuthorBioFlow(input);
    } catch (error) {
        console.error('Error in generateAuthorBio flow:', error);
        return null;
    }
}

const prompt = ai.definePrompt({
  name: 'generateAuthorBioPrompt',
  input: {schema: GenerateAuthorBioInputSchema},
  output: {schema: GenerateAuthorBioOutputSchema},
  prompt: `Write a biography for the author named {{{authorName}}}.`,
});

const generateAuthorBioFlow = ai.defineFlow(
  {
    name: 'generateAuthorBioFlow',
    inputSchema: GenerateAuthorBioInputSchema,
    outputSchema: GenerateAuthorBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

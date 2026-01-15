'use server';

/**
 * @fileOverview Extracts key themes and topics from student feedback comments.
 *
 * - extractKeyThemes - A function that handles the extraction of key themes from feedback.
 * - ExtractKeyThemesInput - The input type for the extractKeyThemes function.
 * - ExtractKeyThemesOutput - The return type for the extractKeyThemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractKeyThemesInputSchema = z.object({
  feedbackComments: z
    .string()
    .describe('The student feedback comments to extract themes from.'),
});
export type ExtractKeyThemesInput = z.infer<typeof ExtractKeyThemesInputSchema>;

const ExtractKeyThemesOutputSchema = z.object({
  themes: z
    .array(z.string())
    .describe('The extracted key themes and topics from the feedback.'),
});
export type ExtractKeyThemesOutput = z.infer<typeof ExtractKeyThemesOutputSchema>;

export async function extractKeyThemes(input: ExtractKeyThemesInput): Promise<ExtractKeyThemesOutput> {
  return extractKeyThemesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractKeyThemesPrompt',
  input: {schema: ExtractKeyThemesInputSchema},
  output: {schema: ExtractKeyThemesOutputSchema},
  prompt: `You are an expert in analyzing student feedback and extracting key themes.

  Analyze the following student feedback comments and extract the key themes and topics discussed. Provide a list of themes that can be used to generate a word cloud.

  Feedback Comments: {{{feedbackComments}}}

  Themes:`,
});

const extractKeyThemesFlow = ai.defineFlow(
  {
    name: 'extractKeyThemesFlow',
    inputSchema: ExtractKeyThemesInputSchema,
    outputSchema: ExtractKeyThemesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

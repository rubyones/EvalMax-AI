'use server';

/**
 * @fileOverview Analyzes student feedback comments to determine the overall sentiment (positive, neutral, negative).
 *
 * - analyzeStudentFeedbackSentiment - A function that analyzes the sentiment of student feedback.
 * - AnalyzeStudentFeedbackSentimentInput - The input type for the analyzeStudentFeedbackSentiment function.
 * - AnalyzeStudentFeedbackSentimentOutput - The return type for the analyzeStudentFeedbackSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStudentFeedbackSentimentInputSchema = z.object({
  feedbackComments: z.string().describe('The student feedback comments to analyze.'),
});
export type AnalyzeStudentFeedbackSentimentInput = z.infer<typeof AnalyzeStudentFeedbackSentimentInputSchema>;

const AnalyzeStudentFeedbackSentimentOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'neutral', 'negative'])
    .describe('The overall sentiment of the student feedback comments.'),
  confidence: z.number().describe('The confidence level of the sentiment analysis (0-1).'),
});
export type AnalyzeStudentFeedbackSentimentOutput = z.infer<typeof AnalyzeStudentFeedbackSentimentOutputSchema>;

export async function analyzeStudentFeedbackSentiment(
  input: AnalyzeStudentFeedbackSentimentInput
): Promise<AnalyzeStudentFeedbackSentimentOutput> {
  return analyzeStudentFeedbackSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStudentFeedbackSentimentPrompt',
  input: {schema: AnalyzeStudentFeedbackSentimentInputSchema},
  output: {schema: AnalyzeStudentFeedbackSentimentOutputSchema},
  prompt: `You are a sentiment analysis expert. Analyze the following student feedback comments and determine the overall sentiment. Your output should be JSON, following this schema: {sentiment: string, confidence: number}. The sentiment should be one of "positive", "neutral", or "negative". The confidence should be a number between 0 and 1.

Feedback Comments: {{{feedbackComments}}}`,
});

const analyzeStudentFeedbackSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeStudentFeedbackSentimentFlow',
    inputSchema: AnalyzeStudentFeedbackSentimentInputSchema,
    outputSchema: AnalyzeStudentFeedbackSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a professional summary of an alumni profile.
 *
 * It includes:
 * - generateProfileSummary: The main function to trigger the profile summary generation.
 * - GenerateProfileSummaryInput: The input type for the profile summary generation.
 * - GenerateProfileSummaryOutput: The output type for the profile summary generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfileSummaryInputSchema = z.object({
  name: z.string().describe('The full name of the alumni.'),
  title: z.string().describe('The current job title of the alumni.'),
  company: z.string().describe('The current company of the alumni.'),
  experience: z
    .string()
    .describe(
      'A detailed summary of the alumni career experience, including previous roles and responsibilities.'
    ),
  education: z
    .string()
    .describe(
      'Details about the alumni education, including degrees, universities, and graduation dates.'
    ),
  skills: z
    .string()
    .describe('A comma-separated list of the alumni skills and expertise.'),
  achievements: z
    .string()
    .describe('A list of notable achievements and awards the alumni has received.'),
});
export type GenerateProfileSummaryInput = z.infer<
  typeof GenerateProfileSummaryInputSchema
>;

const GenerateProfileSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A professional summary of the alumni profile, highlighting key skills, experience, and achievements.'
    ),
});
export type GenerateProfileSummaryOutput = z.infer<
  typeof GenerateProfileSummaryOutputSchema
>;

export async function generateProfileSummary(
  input: GenerateProfileSummaryInput
): Promise<GenerateProfileSummaryOutput> {
  return generateProfileSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfileSummaryPrompt',
  input: {schema: GenerateProfileSummaryInputSchema},
  output: {schema: GenerateProfileSummaryOutputSchema},
  prompt: `You are an expert resume writer specializing in creating professional summaries.

  Based on the following information about an alumni, generate a compelling and concise professional summary. The summary should highlight their key skills, experience, and achievements. Use a tone that is both professional and engaging, suitable for networking and career opportunities.

  Name: {{{name}}}
  Title: {{{title}}}
  Company: {{{company}}}
  Experience: {{{experience}}}
  Education: {{{education}}}
  Skills: {{{skills}}}
  Achievements: {{{achievements}}}

  Summary:`,
});

const generateProfileSummaryFlow = ai.defineFlow(
  {
    name: 'generateProfileSummaryFlow',
    inputSchema: GenerateProfileSummaryInputSchema,
    outputSchema: GenerateProfileSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

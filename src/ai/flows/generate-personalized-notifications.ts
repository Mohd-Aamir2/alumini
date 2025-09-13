'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized notification messages for upcoming events based on user profiles.
 *
 * - generatePersonalizedNotification - A function that generates a personalized notification message.
 * - GeneratePersonalizedNotificationInput - The input type for the generatePersonalizedNotification function.
 * - GeneratePersonalizedNotificationOutput - The return type for the generatePersonalizedNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedNotificationInputSchema = z.object({
  userProfile: z.object({
    interests: z.array(z.string()).describe('The interests of the user.'),
    industry: z.string().describe('The industry of the user.'),
    location: z.string().describe('The location of the user.'),
  }).describe('The profile of the user to generate the notification for.'),
  eventDetails: z.object({
    eventName: z.string().describe('The name of the event.'),
    eventDescription: z.string().describe('The description of the event.'),
    eventDate: z.string().describe('The date of the event.'),
    eventLocation: z.string().describe('The location of the event.'),
    relevantIndustries: z.array(z.string()).describe('The industries that the event is relevant to.'),
  }).describe('The details of the event to generate the notification for.'),
});

export type GeneratePersonalizedNotificationInput = z.infer<typeof GeneratePersonalizedNotificationInputSchema>;

const GeneratePersonalizedNotificationOutputSchema = z.object({
  notificationMessage: z.string().describe('The personalized notification message.'),
});

export type GeneratePersonalizedNotificationOutput = z.infer<typeof GeneratePersonalizedNotificationOutputSchema>;

export async function generatePersonalizedNotification(input: GeneratePersonalizedNotificationInput): Promise<GeneratePersonalizedNotificationOutput> {
  return generatePersonalizedNotificationFlow(input);
}

const generatePersonalizedNotificationPrompt = ai.definePrompt({
  name: 'generatePersonalizedNotificationPrompt',
  input: { schema: GeneratePersonalizedNotificationInputSchema },
  output: { schema: GeneratePersonalizedNotificationOutputSchema },
  prompt: `You are an AI assistant that specializes in generating personalized notification messages for alumni events.

  Given the following user profile:
  User Interests: {{userProfile.interests}}
  User Industry: {{userProfile.industry}}
  User Location: {{userProfile.location}}

  And the following event details:
  Event Name: {{eventDetails.eventName}}
  Event Description: {{eventDetails.eventDescription}}
  Event Date: {{eventDetails.eventDate}}
  Event Location: {{eventDetails.eventLocation}}
  Relevant Industries: {{eventDetails.relevantIndustries}}

  Generate a personalized notification message that will entice the user to attend the event. The message should be concise and engaging.
  The tone should be enthusiastic but professional.
  Make sure the notification includes the event name, date, and location.

  Do not include any salutations or sign-offs (e.g. "Dear Alumni", "Sincerely").
  Just generate the message.

  PERSONALIZED NOTIFICATION MESSAGE:
  `,
});

const generatePersonalizedNotificationFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedNotificationFlow',
    inputSchema: GeneratePersonalizedNotificationInputSchema,
    outputSchema: GeneratePersonalizedNotificationOutputSchema,
  },
  async input => {
    const { output } = await generatePersonalizedNotificationPrompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview AI flow for determining profile update visibility based on user relationship and community ratings.
 *
 * - assessProfileUpdate - Determines if a profile update should be more or less public.
 * - AssessProfileUpdateInput - The input type for the assessProfileUpdate function.
 * - AssessProfileUpdateOutput - The return type for the assessProfileUpdate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessProfileUpdateInputSchema = z.object({
  userRelationshipToPet: z
    .string()
    .describe(
      'The relationship of the user to the pet (e.g., owner, rescuer, vet, stranger).'
    ),
  proposedUpdate: z
    .string()
    .describe('The profile update the user is proposing.'),
  communityRatingOfUser: z
    .number()
    .describe(
      'A number representing the community rating of the user making the update. Higher numbers indicate higher trust.'
    ),
  currentProfileVisibility: z
    .string()
    .describe(
      'The current visibility level of the profile (e.g., public, private, restricted).'
    ),
});
export type AssessProfileUpdateInput = z.infer<
  typeof AssessProfileUpdateInputSchema
>;

const AssessProfileUpdateOutputSchema = z.object({
  visibilityRecommendation: z
    .string()
    .describe(
      'A recommendation for the visibility level of the profile update (more public, less public, or no change).'
    ),
  justification: z
    .string()
    .describe(
      'The AI’s reasoning for the visibility recommendation, considering user relationship, update content, community rating, and current visibility.'
    ),
});
export type AssessProfileUpdateOutput = z.infer<
  typeof AssessProfileUpdateOutputSchema
>;

export async function assessProfileUpdate(
  input: AssessProfileUpdateInput
): Promise<AssessProfileUpdateOutput> {
  return assessProfileUpdateFlow(input);
}

const assessProfileUpdatePrompt = ai.definePrompt({
  name: 'assessProfileUpdatePrompt',
  input: {schema: AssessProfileUpdateInputSchema},
  output: {schema: AssessProfileUpdateOutputSchema},
  prompt: `You are an AI assistant that helps determine the appropriate visibility level for pet profile updates on a community-driven platform.

  Consider the following factors:
  - The user's relationship to the pet: {{{userRelationshipToPet}}}
  - The proposed update: {{{proposedUpdate}}}
  - The community rating of the user: {{{communityRatingOfUser}}}
  - The current profile visibility: {{{currentProfileVisibility}}}

  Based on these factors, recommend a visibility level for the profile update (more public, less public, or no change) and justify your recommendation.

  Ensure that the profile remains accurate and trustworthy, while also respecting privacy.

  Output in JSON format:
  { visibilityRecommendation: string, justification: string }`,
});

const assessProfileUpdateFlow = ai.defineFlow(
  {
    name: 'assessProfileUpdateFlow',
    inputSchema: AssessProfileUpdateInputSchema,
    outputSchema: AssessProfileUpdateOutputSchema,
  },
  async input => {
    const {output} = await assessProfileUpdatePrompt(input);
    return output!;
  }
);

'use server';

import {
  assessProfileUpdate,
  type AssessProfileUpdateInput,
} from '@/ai/flows/community-profile-updates';

export async function suggestUpdate(data: AssessProfileUpdateInput) {
  try {
    const result = await assessProfileUpdate(data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in suggestUpdate action:', error);
    
    // Check if the error is an object and has a message property
    const errorMessage = (error instanceof Error) ? error.message : 'An unknown error occurred.';

    return { success: false, error: `Failed to get suggestion from AI. ${errorMessage}` };
  }
}

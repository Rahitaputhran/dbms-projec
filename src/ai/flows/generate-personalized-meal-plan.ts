'use server';

/**
 * @fileOverview Generates personalized meal plans based on user's TDEE, dietary preferences, and weight goals.
 *
 * - generatePersonalizedMealPlan - A function that handles the meal plan generation process.
 * - GeneratePersonalizedMealPlanInput - The input type for the generatePersonalizedMealPlan function.
 * - GeneratePersonalizedMealPlanOutput - The return type for the generatePersonalizedMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedMealPlanInputSchema = z.object({
  tdee: z.number().describe('The user TDEE (Total Daily Energy Expenditure) in calories.'),
  preferences: z.array(z.string()).describe('The user dietary preferences such as allergies, dislikes, likes and diet types.'),
  goal: z.enum(['Lose Weight', 'Maintain Weight', 'Gain Weight']).describe('The user weight goal.'),
});
export type GeneratePersonalizedMealPlanInput = z.infer<typeof GeneratePersonalizedMealPlanInputSchema>;

const GeneratePersonalizedMealPlanOutputSchema = z.object({
  mealPlan: z.string().describe('A detailed meal plan outlining meals and quantities for each day of the week.'),
});
export type GeneratePersonalizedMealPlanOutput = z.infer<typeof GeneratePersonalizedMealPlanOutputSchema>;

export async function generatePersonalizedMealPlan(input: GeneratePersonalizedMealPlanInput): Promise<GeneratePersonalizedMealPlanOutput> {
  return generatePersonalizedMealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedMealPlanPrompt',
  input: {schema: GeneratePersonalizedMealPlanInputSchema},
  output: {schema: GeneratePersonalizedMealPlanOutputSchema},
  prompt: `You are a nutrition expert tasked with creating personalized meal plans based on user input. Consider the following:

  *   **TDEE (Total Daily Energy Expenditure):** {{{tdee}}} calories.
  *   **Dietary Preferences:** {{{preferences}}}
  *   **Weight Goal:** {{{goal}}} 

  Create a detailed meal plan for each day of the week. Be specific about the food items, quantities and macro breakdown.
  Explain in detail how the meal plan helps achieve the weight goal.
`,
});

const generatePersonalizedMealPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMealPlanFlow',
    inputSchema: GeneratePersonalizedMealPlanInputSchema,
    outputSchema: GeneratePersonalizedMealPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

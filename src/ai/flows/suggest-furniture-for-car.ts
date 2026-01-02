'use server';

/**
 * @fileOverview An AI agent that suggests furniture styles for a car model.
 *
 * - suggestFurnitureForCar - A function that handles the furniture suggestion process based on the car model.
 * - SuggestFurnitureForCarInput - The input type for the suggestFurnitureForCar function.
 * - SuggestFurnitureForCarOutput - The return type for the suggestFurnitureForCar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFurnitureForCarInputSchema = z.object({
  carModel: z.string().describe('The model of the car.'),
});
export type SuggestFurnitureForCarInput = z.infer<typeof SuggestFurnitureForCarInputSchema>;

const SuggestFurnitureForCarOutputSchema = z.object({
  suggestedFurnitureStyles: z
    .string()
    .describe('A list of suggested furniture styles that would fit well inside the car.'),
});
export type SuggestFurnitureForCarOutput = z.infer<typeof SuggestFurnitureForCarOutputSchema>;

export async function suggestFurnitureForCar(
  input: SuggestFurnitureForCarInput
): Promise<SuggestFurnitureForCarOutput> {
  return suggestFurnitureForCarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFurnitureForCarPrompt',
  input: {schema: SuggestFurnitureForCarInputSchema},
  output: {schema: SuggestFurnitureForCarOutputSchema},
  prompt: `You are a world-class interior designer specializing in car interiors.

You will receive the model of the car from the user and will suggest furniture styles that would fit best inside the car.

Car Model: {{{carModel}}}

Suggest furniture styles:
`,
});

const suggestFurnitureForCarFlow = ai.defineFlow(
  {
    name: 'suggestFurnitureForCarFlow',
    inputSchema: SuggestFurnitureForCarInputSchema,
    outputSchema: SuggestFurnitureForCarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

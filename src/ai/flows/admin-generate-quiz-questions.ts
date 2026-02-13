'use server';
/**
 * @fileOverview An AI assistant for administrators to generate quiz questions and explanations
 * based on provided technical documentation.
 *
 * - adminGenerateQuizQuestions - A function that handles the generation of quiz questions.
 * - AdminGenerateQuizQuestionsInput - The input type for the adminGenerateQuizQuestions function.
 * - AdminGenerateQuizQuestionsOutput - The return type for the adminGenerateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminGenerateQuizQuestionsInputSchema = z.object({
  documentationContent: z
    .string()
    .describe('The technical documentation content from which to generate quiz questions.'),
  numberOfQuestions: z
    .number()
    .int()
    .min(1)
    .max(20)
    .optional()
    .default(5)
    .describe('The number of quiz questions to generate.'),
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .optional()
    .default('medium')
    .describe('The desired difficulty level for the generated quiz questions.'),
});
export type AdminGenerateQuizQuestionsInput = z.infer<
  typeof AdminGenerateQuizQuestionsInputSchema
>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The generated quiz question.'),
  options: z
    .array(z.string())
    .min(2)
    .max(5)
    .describe('An array of multiple-choice options for the question.'),
  correctAnswerIndex: z
    .number()
    .int()
    .min(0)
    .describe(
      'The zero-based index of the correct answer within the options array.'
    ),
  explanation: z
    .string()
    .describe(
      'A detailed explanation for the correct answer, based on the documentation.'
    ),
});

const AdminGenerateQuizQuestionsOutputSchema = z.object({
  quizQuestions: z
    .array(QuizQuestionSchema)
    .describe('An array of generated quiz questions.'),
});
export type AdminGenerateQuizQuestionsOutput = z.infer<
  typeof AdminGenerateQuizQuestionsOutputSchema
>;

export async function adminGenerateQuizQuestions(
  input: AdminGenerateQuizQuestionsInput
): Promise<AdminGenerateQuizQuestionsOutput> {
  return adminGenerateQuizQuestionsFlow(input);
}

const adminGenerateQuizQuestionsPrompt = ai.definePrompt({
  name: 'adminGenerateQuizQuestionsPrompt',
  input: {schema: AdminGenerateQuizQuestionsInputSchema},
  output: {schema: AdminGenerateQuizQuestionsOutputSchema},
  prompt: `You are an AI assistant specialized in creating multiple-choice quiz questions based on provided technical documentation.
Your task is to generate {{numberOfQuestions}} {{difficulty}} difficulty multiple-choice questions with 4 options each, one correct answer, and a detailed explanation, all based on the following technical documentation.

Ensure that the questions are directly derivable from the content and the correct answer is clearly supported by the text. The options should be plausible distractors.

Technical Documentation:
{{{documentationContent}}}

Generate the quiz questions in JSON format, strictly following this schema:
\`\`\`json
{{jsonSchema output.schema}}
\`\`\``,
});

const adminGenerateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'adminGenerateQuizQuestionsFlow',
    inputSchema: AdminGenerateQuizQuestionsInputSchema,
    outputSchema: AdminGenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await adminGenerateQuizQuestionsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz questions.');
    }
    return output;
  }
);

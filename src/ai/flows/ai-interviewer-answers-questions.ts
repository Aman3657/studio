'use server';
/**
 * @fileOverview An AI interviewer agent that answers questions about a developer's skills and projects.
 *
 * - aiInterviewerAnswersQuestions - A function that handles the question answering process.
 * - AIInterviewerAnswersQuestionsInput - The input type for the aiInterviewerAnswersQuestions function.
 * - AIInterviewerAnswersQuestionsOutput - The return type for the aiInterviewerAnswersQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIInterviewerAnswersQuestionsInputSchema = z.object({
  question: z.string().describe('The question to ask the AI interviewer.'),
});
export type AIInterviewerAnswersQuestionsInput = z.infer<typeof AIInterviewerAnswersQuestionsInputSchema>;

const AIInterviewerAnswersQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about the developer.'),
});
export type AIInterviewerAnswersQuestionsOutput = z.infer<typeof AIInterviewerAnswersQuestionsOutputSchema>;

export async function aiInterviewerAnswersQuestions(input: AIInterviewerAnswersQuestionsInput): Promise<AIInterviewerAnswersQuestionsOutput> {
  return aiInterviewerAnswersQuestionsFlow(input);
}

const developerData = {
  name: 'Aman',
  title: 'MERN Stack Developer',
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
  projects: [
    {
      name: 'To-Do App',
      description: 'A simple to-do application built with React.',
      techStack: ['React', 'JavaScript', 'CSS'],
      liveDemo: 'https://todo-app.example.com',
      githubRepo: 'https://github.com/aman/todo-app',
    },
    {
      name: 'Simple Blog',
      description: 'A basic blog application built with Node.js and Express.',
      techStack: ['Node.js', 'Express', 'MongoDB'],
      liveDemo: 'https://simple-blog.example.com',
      githubRepo: 'https://github.com/aman/simple-blog',
    },
    {
      name: 'Expense Tracker',
      description: 'An expense tracking application built with React Native.',
      techStack: ['React Native', 'JavaScript'],
      liveDemo: 'https://expense-tracker.example.com',
      githubRepo: 'https://github.com/aman/expense-tracker',
    },
  ],
  bio: 'A MERN stack developer with experience in building web applications.',
};

const aiInterviewerPrompt = ai.definePrompt({
  name: 'aiInterviewerPrompt',
  input: {schema: AIInterviewerAnswersQuestionsInputSchema},
  output: {schema: AIInterviewerAnswersQuestionsOutputSchema},
  prompt: `You are an AI Assistant for Aman, a MERN Stack Developer. Answer questions only about Aman\'s skills, projects, and bio, using the provided data.

Data Source:
```json
{{{JSON.stringify developerData}}}
```

Question: {{{question}}}

Answer:`,
});

const aiInterviewerAnswersQuestionsFlow = ai.defineFlow(
  {
    name: 'aiInterviewerAnswersQuestionsFlow',
    inputSchema: AIInterviewerAnswersQuestionsInputSchema,
    outputSchema: AIInterviewerAnswersQuestionsOutputSchema,
  },
  async input => {
    const {output} = await aiInterviewerPrompt(input);
    return output!;
  }
);

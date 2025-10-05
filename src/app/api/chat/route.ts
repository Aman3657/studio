import { NextResponse } from 'next/server';
import { aiInterviewerAnswersQuestions } from '@/ai/flows/ai-interviewer-answers-questions';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required and must be a string' }, { status: 400 });
    }

    const response = await aiInterviewerAnswersQuestions({ question: message });

    return NextResponse.json({ answer: response.answer });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}

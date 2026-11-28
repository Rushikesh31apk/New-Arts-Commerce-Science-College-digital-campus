/**
 * Central ATHEN AI Assistant Frontend Configuration.
 * Uses same-origin Vercel serverless proxy (/api/athen-*) so private API keys
 * are never exposed in browser code.
 */
export const ATHEN_CONFIG = {
  assistantName: 'ATHEN',
  assistantFullForm: 'Academic Technology & Help Engine',
  tagline: 'Your Intelligent Campus Companion.',
  backendReferenceUrl: 'https://nacparner-ai-backend.onrender.com',
  endpoints: {
    health: '/api/athen-health',
    ask: '/api/athen-ask',
  },
  timeouts: {
    healthMs: 30000,
    askMs: 48000,
  },
  welcomeMessage:
    'Hello! I am ATHEN, your Academic Technology & Help Engine. I can help you explore New Arts College Parner. Ask me about admissions, courses, departments, faculty, fees, scholarships, examinations, or campus facilities.',
  suggestedQuestions: [
    'What courses does the college offer?',
    'How can I apply for admission?',
    'Tell me about the Computer Science Department.',
    'Who is the principal?',
    'What scholarships are available?',
    'Where can I find the examination timetable?',
    'Tell me about the college facilities.',
  ],
};

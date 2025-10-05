# **App Name**: Aman's Portfolio Pro

## Core Features:

- Header/Navigation: Fixed navigation bar with links to Home, Skills, Projects, and Contact sections.
- Hero/Intro Section: Display of the developer's name, title (e.g., 'MERN Stack Developer'), and a brief call-to-action to engage visitors.
- Skills Display: Showcase of the developer's skills (HTML, CSS, JS, React, Node, Express, Mongo, Tailwind) using colorful Tailwind CSS badges.
- Project Cards: Display of 3 placeholder project cards, each showing the tech stack, a live demo link, and a GitHub repo link.
- Contact Form: A basic contact form with email validation that is ready to be connected to Formspree or a backend API endpoint.
- AI Interviewer Chat: A minimal floating chat icon that opens a window where users can ask the AI assistant questions about the developer's skills and projects.  The system prompt instructs the assistant to act as an 'AI Assistant for [Developer's Name]' using data from a hard-coded JSON file about their skills, projects, and bio. This file acts as a tool to inform the AI.
- Backend AI Integration: Node.js serverless function that securely calls the Gemini API using the @google/generative-ai package and the process.env.GEMINI_API_KEY environment variable.

## Style Guidelines:

- Primary color: Deep Blue (#3B82F6) to evoke trust and professionalism.
- Background color: Very light gray (#F9FAFB), almost white, to provide a clean backdrop.
- Accent color: Sky Blue (#0EA5E9) to highlight interactive elements.
- Body and headline font: 'Inter', a sans-serif font for a modern and neutral feel.
- Clean and modern layout utilizing Tailwind CSS grid and flexbox for responsiveness.
- Use simple, professional icons from a library like FontAwesome or Heroicons.
- Subtle fade-in animations when scrolling to different sections to improve user experience.
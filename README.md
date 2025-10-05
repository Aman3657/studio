# Aman's Portfolio Pro

Welcome to Aman's Portfolio Pro! This is a complete, beginner-friendly, responsive MERN-stack developer portfolio website generated with modern web technologies. It's designed to be easily deployable on Vercel and features a unique AI-powered interviewer.

## Features

- **Modern Tech Stack**: Built with Next.js, React, and styled with Tailwind CSS.
- **Responsive Design**: Looks great on all devices, from mobile phones to desktops.
- **AI Interviewer**: A floating chat assistant powered by Google's Gemini API that can answer questions about Aman's skills and projects.
- **Single-Page Layout**: Smooth, intuitive navigation between sections (Home, Skills, Projects, Contact).
- **Dynamic Sections**: Includes a hero introduction, a showcase of skills with badges, project cards with links, and a functional contact form.
- **Easy Deployment**: Set up and deploy to Vercel in minutes.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.x or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A Google AI [API Key](https://ai.google.dev/) for the Gemini API.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    Using npm:
    ```bash
    npm install
    ```
    Or using yarn:
    ```bash
    yarn install
    ```

3.  **Set up environment variables:**
    Create a new file named `.env.local` in the root of your project and add your Google Gemini API key:
    ```
    GOOGLE_API_KEY=your_gemini_api_key_here
    ```
    > **Security Note**: The API key is used securely in a server-side Next.js API route. It will not be exposed to the client-side code.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Deployment on Vercel

Deploying this application to Vercel is a straightforward process.

1.  **Push your code to a Git repository** (e.g., GitHub, GitLab, Bitbucket).

2.  **Import your project on Vercel:**
    - Go to your Vercel dashboard and click "Add New... > Project".
    - Select the Git repository you just pushed your code to.
    - Vercel will automatically detect that this is a Next.js project and configure the build settings.

3.  **Configure Environment Variables:**
    - In the project settings on Vercel, navigate to "Settings > Environment Variables".
    - Add your `GOOGLE_API_KEY` with the same name and value you used in your `.env.local` file.
    - This ensures that your deployed application can securely access the Gemini API.

4.  **Deploy:**
    - Click the "Deploy" button. Vercel will build and deploy your application.
    - Once finished, you will be provided with a public URL for your new portfolio website.

## Project Structure

-   `src/app/`: Contains the main application pages and layouts (App Router).
-   `src/app/api/`: API routes for server-side logic, including the AI chat endpoint.
-   `src/components/`: Reusable React components.
    -   `src/components/ai/`: Components related to the AI feature.
    -   `src/components/layout/`: Layout components like Header and Footer.
    -   `src/components/sections/`: Components for each section of the portfolio page.
    -   `src/components/ui/`: Pre-built UI components from shadcn/ui.
-   `src/ai/`: Contains Genkit AI flows.
-   `public/`: Static assets like images.
-   `tailwind.config.ts`: Tailwind CSS configuration.
-   `next.config.ts`: Next.js configuration.

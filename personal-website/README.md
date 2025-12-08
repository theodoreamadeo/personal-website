# Interactive AI Portfolio

An interactive personal portfolio website featuring an AI-powered chat interface. Visitors can converse with a virtual assistant to learn about my background, skills, projects, and experience.

## ✨ Features

-   **AI Chat Interface**: Powered by the Vercel AI SDK and OpenAI, allowing natural language queries about my professional profile.
-   **Interactive Elements**: Fluid cursor effects, animated transitions, and a responsive design.
-   **Smart Tools**: The AI uses specific tools to retrieve structured data about:
    -   Projects
    -   Skills (Hard & Soft)
    -   Work Experience (Internships)
    -   Resume
    -   Contact Information
-   **Modern UI/UX**: Built with Tailwind CSS, Radix UI, and Framer Motion for a polished look and feel.
-   **Dark Mode Support**: Fully themable interface.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs)
-   **UI Components**: [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)
-   **Package Manager**: pnpm (or npm/yarn)

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+ installed
-   An OpenAI API Key

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/theodoreamadeo/personal-website.git
    cd personal-website
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    pnpm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root directory and add your OpenAI API key:

    ```env
    OPENAI_API_KEY=your_openai_api_key_here
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    # or
    pnpm dev
    # or
    yarn dev
    ```

5.  **Open your browser:**

    Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## 📂 Project Structure

```
src/
├── app/
│   ├── api/            # API routes (AI chat endpoints)
│   ├── chat/           # Chat interface page
│   └── page.tsx        # Landing page
├── components/         # Reusable UI components
│   ├── chat/           # Chat-specific components
│   ├── ui/             # Base UI components (buttons, cards, etc.)
│   └── ...             # Feature components (skills, projects, etc.)
├── lib/                # Utility functions
└── hooks/              # Custom React hooks
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

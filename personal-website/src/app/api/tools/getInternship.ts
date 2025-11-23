import { tool } from 'ai';
import { z } from 'zod';

export const getInternship = tool({
  description:
    "Gives a summary of what kind of internship I'm looking for, plus my contact info and how to reach me. Use this tool when the user asks about my internship search or how to contact me for opportunities.",
  parameters: z.object({}),
  execute: async () => {
    return `Here’s what I’m looking for 👇

- **Duration**: 3-month summer internship starting from **May 2026** to **August 2026**
- **Location**: Preferably **Singapore** or anywhere around the world (remote is also fine!)
- **Focus**: AI development, full-stack web apps, automation, and robotics.
- **Stack**: Python, React/Next.js, Tailwind CSS, TypeScript, GPT, RAG, etc.
- **What I bring**: Real experience with secure on-prem GPTs, deepsearch engines, custom RAG tools, and internship projects that delivered tangible results. Check out my portfolio for more details!
- I move fast, learn faster, and I'm HUNGRYYYYY for big challenges

📬 **Contact me** via:
- Email: theodoreatmadja24@gmail.com
- LinkedIn: [linkedin.com/in/theodoreatmadja](https://www.linkedin.com/in/theodoreatmadja/)
- GitHub: [github.com/theodoreamadeo](https://github.com/theodoreamadeo)

Let's build cool shit together ✌️
    `;
  },
});
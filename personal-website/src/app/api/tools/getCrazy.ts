import { tool } from "ai";
import { z } from "zod";


export const getCrazy = tool({
  description:
    "This tool will explain about my memories and hobbies with friends. Use it when the user asks something like: 'What are your memories and hobbies with friends?' or 'What do you do for fun with your friends?'",
  parameters: z.object({}),
  execute: async () => {
    return "Above are several memories of me with my friends along my high school and university life. They make my life become more colorful and meaningful. I can't imagine how boring my life would be without them. Sport and music are two of my biggest hobbies. It helps me to relax and have fun after a hard day of studying and working. I also love to travel and explore new places. It broadens my horizons and gives me new experiences. Overall, I believe that life is about creating memories and enjoying the journey.";
  },
});
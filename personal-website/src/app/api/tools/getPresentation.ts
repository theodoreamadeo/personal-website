import { tool } from 'ai';
import { z } from 'zod';

export const getPresentation = tool({
  description:
    'This tool returns a concise personal introduction of Theodore Atmadja. It is used to answer the question "Who are you?" or "Tell me about yourself"',
  parameters: z.object({}),
  execute: async () => {
    return {
      presentation:
        "I'm Theodore Atmadja, a 19-year-old Mechanical Engineering student specializing in Intelligent Manufacturing at Nanyang Technological University (NTU) in Singapore. I'm passionate about AI, software development, automation, and robotics, and I'm eager to pursue a career in tech roles related to these areas.",
    };
  },
});
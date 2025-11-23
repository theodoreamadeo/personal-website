// TODO: Update project data with enhanced content

import Image from 'next/image';
import { Image as Img } from 'lucide-react';
import { ChevronRight, Link } from 'lucide-react';
import { Separator } from '../../components/ui/separator';
import { url } from 'inspector';

// Enhanced project content array with all projects
const PROJECT_CONTENT = [
  {
    title: 'SUITS - Smart Unified Intelligent Technology for Style',
    description:
      'SUITS is an AI-powered fashion recommendation system that evaluates a user’s skin tone, gender, and occasion to generate personalized clothing suggestions. It was built as a full-stack solution integrating a Python backend, a TypeScript/Next.js frontend, and Arduino-based hardware for LED visual feedback. The system leverages advanced machine learning models for image analysis and natural language processing to deliver accurate and context-aware fashion advice. SUITS aims to revolutionize the way individuals select their outfits by providing tailored recommendations that enhance personal style and confidence.',
    techStack: [
      'TypeScript',
      'Tailwind CSS',
      'Next.js',
      'Python',
      'FastAPI',
      'Arduino',
      'PostgreSQL',
      'SQLAlchemy',
    ],
    links: [
      {
        name: 'github',
        url: 'https://github.com/theodoreamadeo/suits',
      },
    ],
    date: 'Apr - May 2025',
    images: [
      {
        src: '/suits-1.jpg',
        alt: 'Pitching SUITS to judges',
      },
      {
        src: '/suits-2.jpg',
        alt: 'Presenting to the audience',
      },
      {
        src: '/suits-4.jpg',
        alt: 'Demonstrating the hardware component of SUITS',
      },
      {
        src: '/suits-5.jpg',
        alt: 'Demonstrating the hardware component of SUITS (2)',
      },
      {
        src: '/suits-6.jpg',
        alt: 'Demonstrating the hardware component of SUITS (3)',
      },
      {
        src: '/suits-7.jpg',
        alt: 'Team Photo',
      },
    ],
  },
  {
    title: 'English Financial Summarization',
    description:
      "Working with A*STAR Research, this project automates the process of analyzing and comparing company annual reports across multiple fiscal years. It converts PDF annual reports to markdown format, then uses AI language models to generate comprehensive comparative financial analysis reports following a structured format. The system is designed to handle large documents efficiently, ensuring accurate extraction and summarization of key financial data. This tool aims to streamline financial analysis for investors, analysts, and business professionals by providing clear, concise, and insightful reports derived from complex annual reports.",
    techStack: ['Python'],
    date: 'Sep - Nov 2025',
    links: [
      {
        name: 'github',
        url: 'https://github.com/theodoreamadeo/english-financial-summarization',
      },
    ],
  },
  {
    title: 'Sort-IQ Waste Classifier',
    description:
      "Sort-IQ Waste Classifier is an AI-powered waste classification system built during a 36-hour hackathon. The system helps users properly categorize waste items for better waste management and recycling practices. It utilizes a machine learning model trained on a diverse dataset of waste images to accurately identify and classify various types of waste, such as recyclables, compostables, and landfill items. The project includes a user-friendly interface that allows users to upload images of waste items and receive instant classification results. Sort-IQ aims to promote environmental sustainability by educating users on proper waste disposal and encouraging responsible waste management habits.",
    techStack: [
      'TypeScript',
      'Tailwind CSS',
      'Next.js',
      'YOLOv8',
      'TensorFlow',
      'FastAPI'
    ],
    date: ' Feb 2025',
    links: [
      {
        name: 'github',
        url: 'https://github.com/theodoreamadeo/sort-iq',
      },
    ],
    images: [
      {
        src: '/sortiq-1.jpg',
        alt: 'Main UI of Sort-IQ Waste Classifier',
      },
      {
        src: '/sortiq-2.jpg',
        alt: 'Inplace annotation',
      },
      {
        src: '/sortiq-3.jpg',
        alt: 'Results page showing classification',
      }
    ],
  },
  {
    title: 'Rest and Ride',
    description:
      'In this project, we created an AI-powered prototype for solving elders mobility issues in bus stop. Our solution includes an automated seating system that detects when an elder is waiting for the bus and provides a comfortable seat. Other than that, we also developed an automated roof that extends when it detects rain, providing shelter for waiting passengers. The system uses computer vision to identify elders and weather conditions, ensuring a responsive and user-friendly experience. This project aims to enhance the comfort and convenience of public transportation for elderly individuals.',
    techStack: [
      'Arduino IDE'
    ],
    date: 'Oct - Nov 2024',
    links: [
      {
        name: 'github',
        url: 'https://github.com/theodoreamadeo/rest_and_ride',
      },
    ],
    images: [
      {
        src: '/restandride-1.jpg',
        alt: 'Team photo',
      },
      {
        src: '/restandride-2.jpg',
        alt: 'Automated seating system',
      },
      {
        src: '/restandride-3.jpg',
        alt: 'Automated roof system',
      }
    ],
  },
  {
    title: 'Tennis Match Predictor',
    description:
      "In professional tennis, predicting match outcomes can provide valuable insights for players, coaches, and sports analysts. However, the influence of different performance metrics—such as serve success, age, and ranking—on match results is complex and not fully understood. This dataset offers a comprehensive view of these variables across numerous matches, presenting an opportunity to identify patterns that determine a player’s likelihood of winning.",
    techStack: [
      'Python'
    ],
    date: 'Oct - Nov 2024',
    links: [
      {
        name: 'github',
        url: 'https://github.com/theodoreamadeo/tennis_match_prediction',
      }
    ],
  },
  {
    title: 'NTU Match',
    description:
      "NTU Match is an innovative Telegram bot designed to connect NTU students based on shared interests and preferences. By leveraging a comprehensive questionnaire, the bot gathers information about users' hobbies, study habits, and social preferences. Using this data, NTU Match employs advanced matching algorithms to suggest potential friends or study partners within the NTU community. The bot provides a seamless and interactive experience, allowing users to easily find and connect with like-minded individuals. NTU Match aims to foster a sense of community and enhance the social experience for students at NTU.",
    techStack: [
      'Python'
    ],
    date: 'Aug 2025 - Present',
    links: [
      {
        name: 'Telegram ID',
        url: 'https://t.me/ntumatcha_bot',
      },
    ],
  },
];

// Define interface for project prop
interface ProjectProps {
  title: string;
  description?: string;
  techStack?: string[];
  date?: string;
  links?: { name: string; url: string }[];
  images?: { src: string; alt: string }[];
}

const ProjectContent = ({ project }: { project: ProjectProps }) => {
  // Find the matching project data
  const projectData = PROJECT_CONTENT.find((p) => p.title === project.title);

  if (!projectData) {
    return <div>Project details not available</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header section with description */}
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <span>{projectData.date}</span>
          </div>

          <p className="text-secondary-foreground font-sans text-justify text-base leading-relaxed md:text-lg">
            {projectData.description}
          </p>

          {/* Tech stack */}
          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      {projectData.links && projectData.links.length > 0 && (
        <div className="mb-24">
          <div className="px-6 mb-4 flex items-center gap-2">
            <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
              Links
            </h3>
            <Link className="text-muted-foreground w-4" />
          </div>
          <Separator className="my-4" />
          <div className="space-y-3">
            {projectData.links.map((link, index) => (
                <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F5F5F7] flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
                >
                <span className="font-light capitalize">{link.name}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
            ))}
          </div>
        </div>
      )}

      {/* Images gallery */}
      {projectData.images && projectData.images.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {projectData.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main data export with updated content
export const data = [
  {
    category: 'Personal Project',
    title: 'NTU Match',
    src: '/ntumatch.jpg',
    content: <ProjectContent project={{ title: 'NTU Match' }} />,
  },
  {
    category: 'Academic Project',
    title: 'SUITS',
    src: '/main-logo.png',
    content: <ProjectContent project={{ title: 'SUITS - Smart Unified Intelligent Technology for Style' }} />,
  },
  {
    category: 'Personal Project',
    title: 'Financial Report Summarization',
    src: '/astar.jpg',
    content: <ProjectContent project={{ title: 'English Financial Summarization' }} />,
  },
  {
    category: 'Personal Project',
    title: 'Sort-IQ Waste Classifier',
    src: '/sortiq.jpg',
    content: <ProjectContent project={{ title: 'Sort-IQ Waste Classifier' }} />,
  },
  {
    category: 'Academic Project',
    title: 'Rest and Ride',
    src: '/restandride.png',
    content: <ProjectContent project={{ title: 'Rest and Ride' }} />,
  },
  {
    category: 'Academic Project',
    title: 'Tennis Match Predictor',
    src: '/tennis.png',
    content: <ProjectContent project={{ title: 'Tennis Match Predictor' }} />,
  },
];
'use client';

import { motion } from 'framer-motion';
import { CalendarDays, Code2, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';

const InternshipCard = () => {
  const openMail = () => {
    window.open('mailto:theodoreatmadja24@gmail.com', '_blank');
  };
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-accent mx-auto mt-8 w-full max-w-4xl rounded-3xl px-6 py-8 font-sans sm:px-10 md:px-16 md:py-12"
    >
      {/* Header */}
      <div className="mb-5 flex flex-col items-center sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="bg-muted h-16 w-16 overflow-hidden rounded-full shadow-md">
            <img
              src="/profile-picture.png"
              alt="Profile Picture"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-foreground text-2xl font-semibold">
              Theodore Amadeo Argasetya Atmadja
            </h2>
            <p className="mt-1 text-muted-foreground text-sm">
              Software Engineer Intern - Summer 2026 Application
            </p>
          </div>
        </div>

        {/* Live badge */}
        <div className="mt-4 flex items-center gap-2 sm:mt-0">
          <span className="flex items-center gap-1 rounded-full border border-green-500 px-3 py-0.5 text-sm font-medium text-green-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            Live
          </span>
        </div>
      </div>

      {/* Internship Info */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-1 h-5 w-5 text-blue-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Duration</p>
            <p className="text-muted-foreground text-sm">
              3 months – starting May 2026 (Summer 2026)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 text-green-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Location</p>
            <p className="text-muted-foreground text-sm">
              Preferably Singapore
            </p>
          </div>
        </div>

        {/* Tech stack */}
        <div className="flex items-start gap-3 sm:col-span-2">
          <Code2 className="mt-1 h-5 w-5 text-purple-500" />
          <div className="w-full">
            <p className="text-foreground text-sm font-medium">Tech stack</p>
            <div className="text-muted-foreground grid grid-cols-1 gap-y-1 text-sm sm:grid-cols-2">
              <ul className="decoration-none list-disc pl-4">
                <li>Python, TypeScript, JavaScript, C, C++, Java</li>
                <li>FastAPI, Flask, Next.js, Tailwind CSS</li>
                <li>Docker, AWS, Git</li>
                <li>SQL, PostgreSQL, MySQL, MongoDB</li>
              </ul>

              <ul className="list-disc pl-4">
                <li>LangChain, TensorFlow, PyTorch</li>
                <li>Prisma, SQLAlchemy ORM</li>
                <li>Pandas, NumPy, Matplotlib, Scikit-learn</li>
                <li>RAG, LLM pipelines, chatbots</li>
                <li>
                  <a
                    href="/chat?query=Show%20me%20your%20full%20technical%20skill%20set."
                    className="cursor-pointer items-center text-blue-500 underline"
                  >
                    View full skills
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* What I bring */}
      <div className="mt-10">
        <p className="text-foreground mb-2 text-lg font-semibold">
          What I bring
        </p>
        <p className="text-foreground text-justify text-sm">
          • Real-world software engineering and AI development experience at
          Infineon, where I built automation systems, Webex recovery bots,
          digitized 1,500+ audit records, and developed LLM-powered tools to
          support production engineering. <br /> • I also created NTU Match, a
          Telegram matchmaking platform with 4.2k+ users, contributed to
          A*STAR’s financial document RAG research, and built full-stack ML
          prototypes across multiple engineering projects.
        </p>
      </div>

      {/* Goal */}
      <div className="mt-5">
        <p className="text-foreground mb-2 text-lg font-semibold">Goal</p>
        <p className="text-foreground text-justify text-sm">
          I aim to join a team building impactful AI systems, backend
          infrastructure, or automation tools. I enjoy shipping fast, solving
          difficult engineering problems, and contributing to products that make
          real workflows more intelligent and efficient.
        </p>
      </div>

      {/* Contact button */}
      <div className="mt-5 flex justify-center">
        <button
          onClick={openMail}
          className="cursor-pointer rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-zinc-800"
        >
          Contact me
        </button>
      </div>
    </motion.div>
  );
};

export default InternshipCard;

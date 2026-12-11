import React, { useState } from 'react';
import { BookOpen, Github, Linkedin, Mail, FileText } from 'lucide-react';
import portraitImg from '../assets/images/portrait_researcher_1791181472784.jpg';
import { PROFILE_DATA } from '../data/profileData';
import { PageId } from '../components/Header';
import { PhDGoalSection } from '../components/PhDGoalSection';
import { GoogleScholarIcon } from '../components/icons/GoogleScholarIcon';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCV?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenCV }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="py-10 md:py-14 space-y-12">
      
      {/* Hero Overview */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Portrait & Personal Details */}
          <div className="md:col-span-4 space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-48 sm:w-56 md:w-full max-w-[240px]">
              <div className="aspect-square rounded-sm border border-stone-300/80 overflow-hidden bg-stone-100 shadow-md shadow-stone-800/15">
                {!imageError ? (
                  <img
                    src={portraitImg}
                    alt="Syed Irfan"
                    className="w-full h-full object-cover scale-[1.15]"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-stone-600">
                    <BookOpen className="w-8 h-8 text-stone-400 mb-1" />
                    <span className="font-editorial text-sm font-medium">Syed Irfan</span>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full">
              <h1 className="text-xl sm:text-2xl font-editorial font-medium tracking-tight text-stone-950">
                {PROFILE_DATA.name}
              </h1>
            </div>

            {/* Academic Credentials */}
            <div className="text-xs sm:text-sm text-stone-900 border-l-2 border-stone-500 pl-3 py-1 space-y-1 text-left leading-relaxed w-full">
              <div>
                <strong className="text-stone-950 font-semibold">MSc in Data Science</strong>
                <div className="text-stone-800 text-xs font-normal">University of Greenwich, London</div>
              </div>
              <div>
                <strong className="text-stone-950 font-semibold">BSc in Computer Science &amp; Eng.</strong>
                <div className="text-stone-800 text-xs font-normal">North South University, Dhaka</div>
              </div>
            </div>

            {/* Links & Contact */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-2 text-xs sm:text-sm text-stone-900 w-full text-left">
              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-stone-950 hover:text-stone-700 hover:underline transition-colors"
              >
                <Github className="w-4 h-4 text-stone-900 shrink-0" />
                <span>GitHub</span>
              </a>

              <span className="text-stone-400 select-none">·</span>

              <a
                href={PROFILE_DATA.googleScholar}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-stone-950 hover:text-stone-700 hover:underline transition-colors"
              >
                <GoogleScholarIcon className="w-4 h-4 text-stone-900 shrink-0" />
                <span>Google Scholar</span>
              </a>

              <span className="text-stone-400 select-none">·</span>

              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-stone-950 hover:text-stone-700 hover:underline transition-colors"
              >
                <Linkedin className="w-4 h-4 text-stone-900 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <span className="text-stone-400 select-none">·</span>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-stone-950 hover:text-stone-700 hover:underline transition-colors"
              >
                <Mail className="w-4 h-4 text-stone-900 shrink-0" />
                <span>Email</span>
              </a>

              {onOpenCV && (
                <>
                  <span className="text-stone-400 select-none">·</span>
                  <button
                    onClick={onOpenCV}
                    className="inline-flex items-center gap-1.5 font-semibold text-cyan-800 hover:text-cyan-950 hover:underline transition-colors cursor-pointer"
                    title="View Curriculum Vitae"
                  >
                    <FileText className="w-4 h-4 text-cyan-800 shrink-0" />
                    <span>CV</span>
                  </button>
                </>
              )}
            </div>

          </div>

          {/* Right Column: Narrative Biography */}
          <div className="md:col-span-8 space-y-4 text-[15px] sm:text-[16px] text-stone-900 leading-relaxed font-normal pt-1">
            <h2 className="text-xl sm:text-2xl font-editorial font-medium tracking-tight text-stone-950 pb-1">
              Overview
            </h2>

            <p>
              My academic background is in Data Science and Computer Science, with experience in machine learning, deep learning, generative AI, feature selection, and optimization. I hold an MSc in Data Science from the{' '}
              <a
                href="https://www.gre.ac.uk/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-700 hover:text-cyan-900 hover:underline font-medium"
              >
                University of Greenwich, London
              </a>
              . My MSc dissertation focused on Swarm Intelligence and Dispersive Flies Optimization, supervised by{' '}
              <a
                href="https://www.gre.ac.uk/people/rep/faculty-of-engineering-and-science/dr-mohammad-majid-al-rifaie"
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-700 hover:text-cyan-900 hover:underline font-medium"
              >
                Dr. Mohammad Majid al-Rifaie
              </a>
              . While pursuing my bachelor's degree at{' '}
              <a
                href="https://www.northsouth.edu/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-700 hover:text-cyan-900 hover:underline font-medium"
              >
                North South University
              </a>
              , I also contributed to an IEEE-published undergraduate research project titled{' '}
              <a
                href="https://ieeexplore.ieee.org/document/9068096/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-700 hover:text-cyan-900 hover:underline font-medium"
              >
                Rice Leaf Disease Detection using Machine Learning Techniques
              </a>
              , supervised by{' '}
              <a
                href="https://ece.northsouth.edu/people/dr-sifat-momen/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-700 hover:text-cyan-900 hover:underline font-medium"
              >
                Dr. Sifat Momen
              </a>
              . My experience in machine learning, feature selection, optimization and LLM based applications has broadened my interest in robust, multimodal and reliable AI.
            </p>

            <p>
              <span className="inline-flex items-center gap-1.5 mr-1 align-baseline">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <strong className="font-semibold text-stone-950">Current Interests:</strong>
              </span>
              I am interested in pursuing my doctoral research in the direction of robust learning, conflict-aware reasoning across modalities, representation learning and secure foundation models.
            </p>
          </div>

        </div>
      </div>

      {/* Embedded Research Interests Section */}
      <PhDGoalSection />

    </div>
  );
};

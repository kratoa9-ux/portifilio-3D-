import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { calculateStickyCardMetrics } from '../utils/portfolioMath';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ResilientImage } from './ResilientImage';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: ProjectCardProps) {
  const { targetScale, topOffsetPx } = calculateStickyCardMetrics(index, totalCards);
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        style={{
          scale,
          marginTop: `${topOffsetPx}px`,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <span
              className="font-black leading-none text-[#D7E2EA] tabular-nums shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 76px)' }}
            >
              {project.number}
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                {project.category}
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium uppercase tracking-tight text-[#D7E2EA] truncate">
                {project.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#BBCCD7]/70 truncate mt-0.5">
                {project.deliverables.join(' · ')}
              </p>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project)} />
        </div>

        {/* Bottom Row: 40% (2 stacked) + 60% (1 tall) */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 items-stretch">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141414]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ResilientImage
                src={project.col1Images[0]}
                alt={`${project.name} showcase detail 1`}
                fallbackLabel={`${project.name} — 01`}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141414]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <ResilientImage
                src={project.col1Images[1]}
                alt={`${project.name} showcase detail 2`}
                fallbackLabel={`${project.name} — 02`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="w-full h-[180px] sm:h-[240px] md:h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141414]">
              <ResilientImage
                src={project.col2Image}
                alt={`${project.name} featured composition`}
                fallbackLabel={`${project.name} — Hero Render`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        <div ref={containerRef} className="relative">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

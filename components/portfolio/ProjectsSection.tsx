'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { moreProjects, projects, type Project } from '@/lib/data'
import LiveProjectButton from './LiveProjectButton'
import FadeIn from './FadeIn'

function Panel({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div
      className={`flex flex-col justify-center rounded-[24px] border border-white/10 bg-gradient-to-br from-[#1A0F22] via-[#2A0E33] to-[#3A1600] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:px-10 md:py-5 ${className}`}
    >
      {children}
    </div>
  )
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project
  index: number
  total: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const top = `24px + ${index} * min(28px, 2.2vh)`
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div
      ref={ref}
      className="sticky"
      // Later cards stick lower, so each is sized to end just above the fold.
      style={{ top: `calc(${top})`, height: `min(85vh, 100vh - (${top}) - 16px)`, minHeight: 480 }}
    >
      <motion.div
        style={{ scale }}
        className="flex h-full flex-col gap-4 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-6 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 8.75rem)' }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                {project.subtitle}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.title}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? <LiveProjectButton href={project.liveUrl} label="Live Demo" /> : null}
            {project.url ? <LiveProjectButton href={project.url} label="GitHub" /> : null}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className="flex gap-3 sm:w-[40%] sm:flex-col">
            <Panel className="flex-1 text-center">
              <p
                className="text-balance font-medium leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(0.95rem, 2.2vw, 1.9rem)' }}
              >
                {project.metrics}
              </p>
            </Panel>
            <Panel className="flex-1 text-center">
              <p className="text-balance text-xs leading-relaxed text-[#D7E2EA]/70 sm:text-sm md:text-lg">
                {project.tags.join(', ')}
              </p>
            </Panel>
          </div>
          <Panel className="flex-1 sm:w-[60%] sm:flex-none">
            <p
              className="leading-relaxed text-[#D7E2EA]"
              style={{ fontSize: 'clamp(0.875rem, 1.7vw, 1.4rem)' }}
            >
              {project.description}
            </p>
          </Panel>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 10rem)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} total={projects.length} />
        ))}
      </div>

      <div className="mx-auto mt-24 max-w-5xl">
        <FadeIn>
          <h3
            className="mb-10 font-medium uppercase text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
          >
            More projects
          </h3>
        </FadeIn>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {moreProjects.map((project, idx) => (
            <FadeIn key={project.title} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 p-6">
                <h4 className="mb-2 font-semibold md:text-xl text-[#D7E2EA]">{project.title}</h4>
                <p className="mb-3 text-sm leading-relaxed text-[#D7E2EA]/70 md:text-base">
                  {project.description}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="text-sm font-medium text-[#D7E2EA] underline md:text-base underline-offset-4 transition-opacity duration-200 hover:opacity-70"
                >
                  GitHub
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

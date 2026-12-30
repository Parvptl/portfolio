'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { projects, type Project } from '@/lib/data'
import LiveProjectButton from './LiveProjectButton'
import FadeIn from './FadeIn'

function Placeholder({
  label,
  className,
  style,
}: {
  label: string
  className: string
  style?: React.CSSProperties
}) {
  return (
    <div
      style={style}
      className={`flex flex-col items-center justify-center gap-2 rounded-[40px] border border-white/10 bg-gradient-to-br from-[#1A0F22] via-[#2A0E33] to-[#3A1600] sm:rounded-[50px] md:rounded-[60px] ${className}`}
    >
      <Sparkles className="h-6 w-6 text-[#D7E2EA]/70" aria-hidden="true" />
      <span className="px-4 text-center text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70">
        {label}
      </span>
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div
      ref={ref}
      className="sticky h-[85vh]"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="flex h-full flex-col gap-4 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-6 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span
              className="font-black text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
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

        <div className="flex min-h-0 flex-1 gap-3">
          <div className="flex w-[40%] flex-col gap-3">
            <Placeholder
              label={project.tags[0] ?? project.title}
              className="w-full"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <Placeholder
              label={project.metrics}
              className="w-full flex-1"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <Placeholder
            label={project.tags.slice(1).join(' · ') || project.title}
            className="h-full w-[60%]"
          />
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
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  )
}

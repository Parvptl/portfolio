import { experience } from '@/lib/data'
import FadeIn from './FadeIn'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase tracking-tight"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          >
            Experience
          </h2>
        </FadeIn>

        <div className="space-y-12">
          {experience.map((exp, idx) => (
            <FadeIn key={exp.company} delay={idx * 0.1}>
              <div className="relative border-l border-white/15 pl-8">
                <div className="absolute left-0 -translate-x-1/2 top-1.5 h-3 w-3 rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C]" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold md:text-2xl text-[#D7E2EA]">{exp.company}</h3>
                  <span className="text-xs font-semibold uppercase md:text-sm tracking-wide text-[#D7E2EA]/50">
                    {exp.period}
                  </span>
                </div>

                <p className="mb-5 text-sm font-medium md:text-base text-[#D7E2EA]/70">
                  {exp.role}
                  {exp.location ? ` · ${exp.location}` : ''}
                </p>

                <ul className="space-y-3 md:text-lg">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-[#D7E2EA]/80">
                      <span aria-hidden="true" className="mt-[0.75em] h-1 w-1 shrink-0 rounded-full bg-[#D7E2EA]/40" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

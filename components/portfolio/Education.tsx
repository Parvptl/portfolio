import { education } from '@/lib/data'
import FadeIn from './FadeIn'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase tracking-tight"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          >
            Education
          </h2>
        </FadeIn>

        <FadeIn>
          <div className="relative border-l border-white/15 pl-8">
            <div className="absolute left-0 -translate-x-1/2 top-1.5 h-3 w-3 rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold md:text-2xl text-[#D7E2EA]">{education.school}</h3>
              <span className="text-xs font-semibold uppercase md:text-sm tracking-wide text-[#D7E2EA]/50">
                {education.period}
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-[#D7E2EA]/80 md:text-lg">{education.degree}</p>
            <p className="leading-relaxed text-[#D7E2EA]/80 md:text-lg">{education.grade}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

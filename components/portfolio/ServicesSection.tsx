import { skills } from '@/lib/data'
import FadeIn from './FadeIn'

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <h2
        className="mb-16 text-center font-black uppercase text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 10rem)' }}
      >
        Skills
      </h2>

      <div className="mx-auto max-w-5xl">
        {skills.map((group, i) => (
          <FadeIn key={group.category} delay={i * 0.1}>
            <div
              className="flex items-start gap-5 py-8 sm:gap-8 sm:py-10 md:py-12"
              style={
                i > 0 ? { borderTop: '1px solid rgba(12, 12, 12, 0.15)' } : undefined
              }
            >
              <span
                className="shrink-0 font-black leading-[0.8] text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 8.75rem)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3 pt-1">
                <h3
                  className="font-medium uppercase leading-none text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {group.category}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {group.items.join(', ')}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

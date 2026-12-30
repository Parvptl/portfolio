import { achievements } from '@/lib/data'
import FadeIn from './FadeIn'

export default function Achievements() {
  return (
    <section className="bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase tracking-tight"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          >
            Achievements
          </h2>
        </FadeIn>

        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {achievements.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 p-6">
                <h3 className="mb-2 font-semibold md:text-xl text-[#D7E2EA]">{item.title}</h3>
                <p className="text-sm leading-relaxed md:text-base text-[#D7E2EA]/70">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

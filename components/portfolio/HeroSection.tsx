import Navbar from './Navbar'
import ContactButton from './ContactButton'
import Magnet from './Magnet'
import FadeIn from './FadeIn'
import HeroPortrait from './HeroPortrait'

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      {/* z-30 keeps the nav above the portrait (z-10) and bottom bar (z-20) —
          the portrait is tall enough to overlap the centre nav links. */}
      <FadeIn delay={0} y={-20} className="relative z-30">
        <Navbar />
      </FadeIn>

      <div className="overflow-hidden mt-6 sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] font-black uppercase leading-none tracking-tight">
            Hi, i&apos;m parv
          </h1>
        </FadeIn>
      </div>

      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        // pointer-events-none: the portrait is decorative and the magnetic effect
        // tracks mousemove on window, so it never needs to capture clicks itself.
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]"
      >
        <FadeIn delay={0.6} y={30}>
          <HeroPortrait />
        </FadeIn>
      </Magnet>

      {/* mt-auto pins this to the bottom of the h-screen column */}
      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[340px]"
        >
          <p
            className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            an ml &amp; backend engineer driven by building systems that hold up under real load
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}

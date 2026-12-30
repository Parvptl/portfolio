import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import ContactButton from './ContactButton'
import { NeuralNet, Microchip, Database, Container } from './DecorObjects'

const bio =
  "I build models that hold up on data they haven't seen, then get them running on a server or a phone. I'm a final-year Data Science and Engineering student at IIT Palakkad, and I'm looking for a full-time ML role from mid-2027."

const decor = [
  {
    key: 'neural-net',
    Object: NeuralNet,
    delay: 0.1,
    x: -80,
    position: 'left-[1%] top-[4%] sm:left-[2%] md:left-[4%]',
    size: 'scale-[0.55] sm:scale-75 md:scale-100 2xl:scale-[1.4]',
  },
  {
    key: 'microchip',
    Object: Microchip,
    delay: 0.15,
    x: 80,
    position: 'right-[1%] top-[4%] sm:right-[2%] md:right-[4%]',
    size: 'scale-[0.55] sm:scale-75 md:scale-100 2xl:scale-[1.4]',
  },
  {
    key: 'database',
    Object: Database,
    delay: 0.25,
    x: -80,
    position: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    size: 'scale-50 sm:scale-[0.68] md:scale-90 2xl:scale-[1.3]',
  },
  {
    key: 'container',
    Object: Container,
    delay: 0.3,
    x: 80,
    position: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    size: 'scale-[0.55] sm:scale-75 md:scale-100 2xl:scale-[1.4]',
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center gap-16 overflow-hidden px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10"
    >
      {/* Decorative 3D objects — absolutely positioned so they stay out of the flex flow */}
      {decor.map(({ key, Object, delay, x, position, size }) => (
        <FadeIn
          key={key}
          delay={delay}
          x={x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute ${position}`}
        >
          <Object className={`${size} select-none`} />
        </FadeIn>
      ))}

      <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 10rem)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text={bio}
          className="max-w-[42rem] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
        />
      </div>

      <div className="relative">
        <ContactButton />
      </div>
    </section>
  )
}

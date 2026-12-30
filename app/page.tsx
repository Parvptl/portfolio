import HeroSection from '@/components/portfolio/HeroSection'
import MarqueeSection from '@/components/portfolio/MarqueeSection'
import AboutSection from '@/components/portfolio/AboutSection'
import ServicesSection from '@/components/portfolio/ServicesSection'
import ProjectsSection from '@/components/portfolio/ProjectsSection'
import Experience from '@/components/portfolio/Experience'
import Education from '@/components/portfolio/Education'
import Achievements from '@/components/portfolio/Achievements'
import Leadership from '@/components/portfolio/Leadership'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] selection:bg-primary/20 selection:text-primary" style={{ overflowX: 'clip' }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only fixed top-4 left-4 z-[100] px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-md shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Skip to main content
      </a>

      <main id="main-content" className="focus-visible:outline-none">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <Experience />
        <Education />
        <Achievements />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

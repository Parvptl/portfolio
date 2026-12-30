'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import FadeIn from './FadeIn'
import ContactButton from './ContactButton'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleEmailClick = () => {
    navigator.clipboard.writeText('parv4careers@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-[#0C0C0C] px-5 py-24 text-center sm:px-8 md:px-10">
      <div className="mx-auto max-w-2xl space-y-8">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
          >
            Let&apos;s talk
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-lg text-[#D7E2EA]/70">
            Hiring for an ML role from mid-2027, or have a hard problem to solve? I&apos;d like to hear about it.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <ContactButton onClick={handleEmailClick} label={copied ? 'Copied!' : 'Email Me'} />
            {copied && (
              <span className="flex items-center gap-1 text-sm text-[#D7E2EA]/70">
                <Check className="h-4 w-4" aria-hidden="true" /> Address copied
              </span>
            )}
            <a
              href="https://www.linkedin.com/in/parvptl/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
            >
              LinkedIn
            </a>
            <a
              href="/Parv_Patel.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
            >
              Resume
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

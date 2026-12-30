export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0C0C0C] px-5 py-12 sm:px-8 md:px-10" aria-label="Footer Navigation">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-sm text-[#D7E2EA]/60 md:text-base sm:flex-row">
        <span>© 2026 Parv Patel. All rights reserved.</span>
        <div className="flex gap-8">
          {[
            { href: 'https://github.com/Parvptl', label: 'GitHub' },
            { href: 'https://www.linkedin.com/in/parvptl/', label: 'LinkedIn' },
            { href: 'mailto:parv4careers@gmail.com', label: 'Email' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="transition-colors duration-300 hover:text-[#D7E2EA]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

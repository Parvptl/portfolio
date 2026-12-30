const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '/Parv_Patel.pdf', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <nav
      aria-label="Main Navigation"
      className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          {...(link.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          className="text-xs min-[420px]:text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-normal min-[420px]:tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}

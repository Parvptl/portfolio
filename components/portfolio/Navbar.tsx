const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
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
          className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}

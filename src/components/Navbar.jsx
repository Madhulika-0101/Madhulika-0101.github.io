import { useState, useEffect } from 'react'
import { ArrowUpRight, Github, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_ITEMS = [
  { id: 'systems', label: 'Systems', num: '01' },
  { id: 'research', label: 'Research', num: '02' },
  { id: 'background', label: 'Achievements', num: '03' },
  { id: 'contact', label: 'Connect', num: '04' },
]

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0B0D10]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0B0D10]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-baseline focus:outline-none"
          aria-label="S Madhulika Home"
        >
          <span className="font-serif text-xl tracking-tight text-[#F3F4F6] group-hover:text-white transition-colors">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group flex items-center gap-1.5 text-sm transition-colors ${
                  isActive ? 'text-[#F3F4F6]' : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] transition-colors ${
                    isActive ? 'text-[#2DD4BF]' : 'text-[#525A68] group-hover:text-[#2DD4BF]'
                  }`}
                >
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={PROFILE.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#E5E7EB] transition-all hover:border-[#2DD4BF]/50 hover:bg-[#2DD4BF]/[0.08] hover:text-white"
          >
            <Github className="h-3.5 w-3.5 text-[#2DD4BF]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-md border border-white/[0.1] p-2 text-[#D1D5DB] hover:bg-white/[0.05]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#0E1116] px-6 py-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 py-1.5 text-sm text-[#D1D5DB] hover:text-white"
              >
                <span className="font-mono text-xs text-[#2DD4BF]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={PROFILE.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-md border border-white/[0.14] bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-[#F3F4F6]"
            >
              <Github className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>GitHub Repositories</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

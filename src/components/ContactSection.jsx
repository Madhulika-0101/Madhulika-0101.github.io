import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <footer id="contact" className="bg-[#0B0D10] pt-20 pb-4 lg:pt-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.1] bg-[#11141A] p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2DD4BF]">
                04 // Connect
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#F5F5F4] sm:text-4xl">
                Let’s build reliable AI systems together.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Currently seeking AI / ML Engineering internships, applied research collaborations,
                and challenging system-building opportunities. Reach out directly via email or
                LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#F3F4F6] px-5 py-2.5 text-sm font-medium text-[#0B0D10] transition-colors hover:bg-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-[#E5E7EB] transition-colors hover:border-[#2DD4BF]/50 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      <span className="text-[#5EEAD4]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3.5 lg:items-end font-mono text-xs">
              <a
                href={PROFILE.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C5CBD6] hover:text-[#5EEAD4] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>github.com/Madhulika-0101</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C5CBD6] hover:text-[#5EEAD4] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>linkedin.com/in/s-madhulika</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 font-mono text-xs text-[#6B7280] sm:flex-row">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#9CA3AF] hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Full-width translucent display wordmark */}
      <div
        aria-hidden="true"
        className="mt-12 w-full overflow-hidden px-3 sm:px-6 select-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1000 132"
          className="block w-full h-auto"
          preserveAspectRatio="xMidYMid meet"
        >
          <text
            x="500"
            y="112"
            textAnchor="middle"
            textLength="990"
            lengthAdjust="spacing"
            fill="rgba(255, 255, 255, 0.065)"
            className="font-sans font-semibold uppercase"
            fontSize="126"
          >
            MADHULIKA
          </text>
        </svg>
      </div>
    </footer>
  )
}

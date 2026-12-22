import { ArrowDownRight, MapPin } from 'lucide-react'
import { CURRENTLY_EXPLORING, ENGINEERING_PRINCIPLES, PROFILE } from '../data/portfolioData'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0D10]">
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#9CA3AF]">
              <span className="inline-flex items-center rounded-full border border-[#2DD4BF]/25 bg-[#2DD4BF]/[0.07] px-3 py-1 text-[#5EEAD4]">
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#7B8494]">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
            </div>

            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
              00 // Artificial Intelligence · Systems · Research
            </p>

            <h1 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] text-[#F5F5F4] sm:text-5xl lg:text-[3.4rem]">
              Engineering reliable{' '}
              <span className="italic text-[#E5E2DC]">AI systems</span>—from empirical benchmarks to
              production infrastructure.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A8B3] sm:text-[1.0625rem]">
              {PROFILE.subheadline}
            </p>

            {/* Primary CTA row */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#systems"
                className="inline-flex items-center gap-2 rounded-md bg-[#F3F4F6] px-5 py-2.5 text-sm font-medium text-[#0B0D10] transition-colors hover:bg-white"
              >
                <span>Explore Selected Systems</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-white/[0.28] hover:bg-white/[0.06]"
              >
                <span>Read Research Papers</span>
              </a>
            </div>
          </div>

          {/* Right column: Engineering Philosophy */}
          <aside className="lg:col-span-5 lg:mt-8" aria-label="Engineering principles">
            <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#11141A]/95 shadow-2xl shadow-black/40">
              <div className="border-b border-white/[0.08] px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2DD4BF]">
                  How I Engineer
                </span>
              </div>

              <div className="p-6">
                <div className="space-y-5">
                  {ENGINEERING_PRINCIPLES.map((principle) => (
                    <div key={principle.num} className="flex items-start gap-3.5">
                      <span className="mt-0.5 font-mono text-[11px] text-[#525A68]">
                        {principle.num}
                      </span>
                      <div>
                        <h2 className="text-sm font-medium text-[#F3F4F6]">{principle.title}</h2>
                        <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280]">
                    Currently Exploring
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {CURRENTLY_EXPLORING.map((topic) => (
                      <span
                        key={topic}
                        className="rounded border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#C5CBD6]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { PUBLICATIONS } from '../data/portfolioData'

export default function ResearchSection() {
  return (
    <section id="research" className="border-b border-white/[0.08] bg-[#0D1015] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2DD4BF]">
            02 // Research &amp; Publications
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#F5F5F4] sm:text-4xl">
            Conference Papers &amp; Manuscripts
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            Published work across assistive audio intelligence and generative materials informatics,
            alongside forthcoming research in edge multi-agent traffic control.
          </p>
        </div>

        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:gap-8"
            >
              {/* Left venue & status column */}
              <div className="md:col-span-3 space-y-2.5">
                <div className="inline-flex items-center rounded border border-[#2DD4BF]/30 bg-[#2DD4BF]/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-[#5EEAD4]">
                  {pub.venue}
                </div>

                {pub.published && (
                  <div>
                    <span className="inline-flex items-center font-mono text-[11px] text-[#9CA3AF]">
                      {pub.status}
                    </span>
                  </div>
                )}

                <p className="font-mono text-[11px] leading-relaxed text-[#6B7280]">
                  {pub.venueFull}
                </p>
              </div>

              {/* Right editorial paper body */}
              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl leading-snug text-[#F5F5F4]">{pub.title}</h3>

                {/* Key empirical findings bar */}
                {pub.keyMetrics && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {pub.keyMetrics.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/[0.08] bg-[#12161E] px-2.5 py-0.5 font-mono text-[11px] text-[#5EEAD4] tabular-nums"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <p className="mt-3.5 text-sm leading-relaxed text-[#A1A8B3]">{pub.abstract}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#9CA3AF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {pub.published && pub.paperUrl && (
                  <div className="mt-4">
                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#F3F4F6] px-3.5 py-1.5 font-mono text-xs font-medium text-[#0B0D10] transition-colors hover:bg-white"
                    >
                      <span>Read on {pub.paperPlatform}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

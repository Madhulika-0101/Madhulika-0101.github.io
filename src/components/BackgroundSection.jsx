import { Award, BadgeCheck, GraduationCap, Medal, Trophy, Users } from 'lucide-react'
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData'

const CATEGORY_ICON = {
  Hackathon: Trophy,
  Leadership: Users,
  Athletics: Medal,
  Academic: Award,
}

export default function BackgroundSection() {
  return (
    <section id="background" className="border-b border-white/[0.08] bg-[#0D1015] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2DD4BF]">
            03 // Achievements, Leadership &amp; Education
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#F5F5F4] sm:text-4xl">
            Recognition, Community &amp; Academic Foundation
          </h2>
        </div>

        {/* Achievements & Leadership 2x2 grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => {
            const Icon = CATEGORY_ICON[item.category] || Award
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#11141A] p-6 transition-colors hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[#9CA3AF] uppercase tracking-wider">
                      <Icon className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      {item.category}
                    </span>
                    <span className="text-[#6B7280]">{item.period}</span>
                  </div>

                  <h3 className="mt-3.5 font-serif text-xl leading-snug text-[#F5F5F4]">
                    {item.title}
                  </h3>

                  <div className="mt-2.5 inline-flex items-center rounded border border-[#2DD4BF]/25 bg-[#2DD4BF]/[0.07] px-2.5 py-0.5 font-mono text-xs text-[#5EEAD4]">
                    {item.highlight}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">{item.detail}</p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Education + Certifications row */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card (no repeated CGPA here) */}
          <div className="lg:col-span-8 rounded-xl border border-white/[0.09] bg-[#11141A] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                <GraduationCap className="h-4 w-4 text-[#2DD4BF]" />
                Education
              </span>
              <span className="font-mono text-xs text-[#6B7280]">{EDUCATION.period}</span>
            </div>

            <h3 className="mt-4 font-serif text-2xl text-[#F5F5F4]">{EDUCATION.degree}</h3>
            <p className="mt-1 text-sm text-[#A1A8B3]">
              {EDUCATION.institution} · {EDUCATION.location}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#7B8494]">
                Selected Coursework
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {EDUCATION.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#C5CBD6]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="lg:col-span-4 rounded-xl border border-white/[0.09] bg-[#11141A] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
              <BadgeCheck className="h-4 w-4 text-[#2DD4BF]" />
              <span>Certifications</span>
            </div>

            <ul className="mt-5 divide-y divide-white/[0.07]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="text-sm font-medium text-[#E5E7EB]">{cert.title}</div>
                  <div className="mt-0.5 font-mono text-xs text-[#7B8494]">{cert.issuer}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { ArrowUpRight, BookOpen, ChevronRight, Layers, RotateCcw } from 'lucide-react'
import { PROFILE, PROJECT_CATEGORIES, PROJECT_LANGUAGES, PROJECTS } from '../data/portfolioData'

export default function ProjectsSection({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) {
  const [activeLanguage, setActiveLanguage] = useState('All')

  const domainProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  const filtered =
    activeLanguage === 'All'
      ? domainProjects
      : domainProjects.filter((project) => project.languages?.includes(activeLanguage))

  const hasActiveFilters = activeCategory !== 'All' || activeLanguage !== 'All'

  const resetFilters = () => {
    onCategoryChange('All')
    setActiveLanguage('All')
  }

  return (
    <section id="systems" className="border-b border-white/[0.08] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2DD4BF]">
              01 // Selected Systems &amp; Case Studies
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#F5F5F4] sm:text-4xl">
              Applied AI, Signals &amp; Production Systems
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              End-to-end projects built with quantitative evaluation, ablation studies, and
              deployment rigor—AI systems featured first. Click any project to inspect its
              architecture pipeline and benchmarks.
            </p>
          </div>

          <a
            href={PROFILE.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start md:self-end rounded-md border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-[#D1D5DB] transition-colors hover:border-[#2DD4BF]/40 hover:text-white"
          >
            <span>All GitHub Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#2DD4BF]" />
          </a>
        </div>

        {/* Dual Filter Controls: Domain + Language */}
        <div className="mt-8 space-y-3">
          {/* Domain filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] w-16">
              Domain
            </span>
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by domain"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#2DD4BF]/50 bg-[#2DD4BF]/[0.1] text-[#F3F4F6]'
                        : 'border-white/[0.09] bg-[#12151B] text-[#9CA3AF] hover:border-white/[0.2] hover:text-[#E5E7EB]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className={isActive ? 'text-[#5EEAD4]' : 'text-[#5C6472]'}>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Language filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] w-16">
              Language
            </span>
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by programming language"
            >
              {PROJECT_LANGUAGES.map((lang) => {
                const count =
                  lang === 'All'
                    ? domainProjects.length
                    : domainProjects.filter((p) => p.languages?.includes(lang)).length
                const isActive = activeLanguage === lang
                return (
                  <button
                    key={lang}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLanguage(lang)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#2DD4BF]/50 bg-[#2DD4BF]/[0.1] text-[#F3F4F6]'
                        : count === 0
                          ? 'border-white/[0.05] bg-[#0E1116] text-[#525A68] hover:border-white/[0.12] hover:text-[#8E96A4]'
                          : 'border-white/[0.08] bg-[#101318] text-[#9CA3AF] hover:border-white/[0.18] hover:text-[#E5E7EB]'
                    }`}
                  >
                    <span>{lang}</span>
                    <span className={isActive ? 'text-[#5EEAD4]' : 'text-[#525A68]'}>{count}</span>
                  </button>
                )
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] text-[#7B8494] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Project cards grid (or clean empty state if combined filter matches 0) */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#11141A] p-10 text-center">
            <p className="font-serif text-xl text-[#E5E7EB]">
              No projects match <span className="text-[#5EEAD4]">{activeCategory}</span> +{' '}
              <span className="text-[#5EEAD4]">{activeLanguage}</span>.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#F3F4F6] transition-colors hover:border-[#2DD4BF]/50 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>Show all projects</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filtered.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProject(project)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect case study for ${project.title}`}
                className="group relative flex flex-col justify-between rounded-xl border border-white/[0.085] bg-[#11141A] p-6 transition-all duration-200 hover:border-white/[0.2] hover:bg-[#141820] focus:outline-none focus:ring-1 focus:ring-[#2DD4BF]/60 cursor-pointer"
              >
                <div>
                  {/* Top metadata bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#525A68]">{project.index}</span>
                      <span className="rounded border border-white/[0.09] bg-white/[0.03] px-2 py-0.5 text-[#A1A8B3]">
                        {project.category}
                      </span>
                      {project.publicationTag && (
                        <span className="inline-flex items-center gap-1 rounded border border-[#2DD4BF]/25 bg-[#2DD4BF]/[0.07] px-2 py-0.5 text-[#5EEAD4]">
                          <BookOpen className="h-3 w-3" />
                          {project.publicationTag}
                        </span>
                      )}
                    </div>
                    <span className="text-[#6B7280]">{project.date}</span>
                  </div>

                  {/* Title & summary */}
                  <h3 className="mt-4 font-serif text-2xl leading-snug tracking-tight text-[#F3F4F6] group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{project.summary}</p>
                </div>

                {/* Tech stack & footer trigger */}
                <div className="mt-5 pt-4 border-t border-white/[0.07]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 6).map((item) => (
                      <span
                        key={item}
                        className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#9CA3AF]"
                      >
                        {item}
                      </span>
                    ))}
                    {project.tech.length > 6 && (
                      <span className="rounded bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#6B7280]">
                        +{project.tech.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-[#D1D5DB] group-hover:text-[#5EEAD4] transition-colors">
                      <Layers className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      <span>
                        Inspect Architecture {project.benchmark ? '& Model Benchmarks' : '& Metrics'}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:text-[#5EEAD4]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

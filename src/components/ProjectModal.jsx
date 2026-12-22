import { useEffect } from 'react'
import { CheckCircle2, Cpu, GitBranch, Lock, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#101319] shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#101319]/95 px-6 py-5 backdrop-blur-md">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9CA3AF]">
              <span className="text-[#2DD4BF]">CASE STUDY {project.index}</span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.date}</span>
              {project.isPrivate && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-[#9CA3AF]">
                    <Lock className="h-3 w-3" />
                    Private Repo
                  </span>
                </>
              )}
            </div>
            <h3
              id="modal-project-title"
              className="mt-1.5 font-serif text-2xl leading-snug text-[#F5F5F4] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-2 text-[#9CA3AF] transition-colors hover:border-white/[0.2] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-7">
          {/* Metrics row */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.08] bg-[#0B0D10] p-4"
              >
                <div className="font-mono text-2xl font-medium text-[#5EEAD4] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#E5E7EB]">{metric.label}</div>
                <div className="mt-0.5 font-mono text-[11px] text-[#6B7280]">{metric.sub}</div>
              </div>
            ))}
          </div>

          {/* Problem context */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
              Problem &amp; Context
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">{project.problem}</p>
          </div>

          {/* System architecture pipeline */}
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
              <GitBranch className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>System Architecture Pipeline</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.architecture.map((node) => (
                <div
                  key={node.stage}
                  className="rounded-lg border border-white/[0.08] bg-[#141821] p-4"
                >
                  <div className="font-mono text-xs font-medium text-[#5EEAD4]">{node.stage}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B3BAC6]">{node.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Empirical Benchmark Table */}
          {project.benchmark && (
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
                <Cpu className="h-3.5 w-3.5 text-[#2DD4BF]" />
                <span>Empirical Benchmark</span>
              </div>
              <p className="mt-1.5 text-xs text-[#7B8494]">{project.benchmark.caption}</p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-white/[0.09] bg-[#0B0D10]">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-[#8E96A4]">
                      {project.benchmark.columns.map((col) => (
                        <th key={col} className="px-3.5 py-2.5 font-medium whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {project.benchmark.rows.map((row) => (
                      <tr
                        key={row.values[0]}
                        className={
                          row.selected
                            ? 'bg-[#2DD4BF]/[0.08] text-[#F3F4F6]'
                            : 'text-[#A1A8B3] hover:bg-white/[0.02]'
                        }
                      >
                        {row.values.map((val, idx) => (
                          <td
                            key={idx}
                            className={`px-3.5 py-2.5 whitespace-nowrap ${
                              idx === 0 && row.selected ? 'font-semibold text-[#5EEAD4]' : ''
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Engineering highlights */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
              Key Engineering Decisions
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D1D5DB]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full technology stack */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
              Full Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[#D1D5DB]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Modal footer hint */}
          <div className="flex items-center justify-between border-t border-white/[0.08] pt-5">
            <span className="font-mono text-[11px] text-[#6B7280]">
              {project.isPrivate
                ? 'Private repository · press ESC to close'
                : 'Press ESC or click outside to close'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

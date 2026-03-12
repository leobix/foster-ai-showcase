import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useMemo } from 'react'
import students from '../data/students.json'

function DocLink({ doc, color = 'blue' }) {
  const colors = {
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', hover: 'hover:bg-blue-500/20' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', hover: 'hover:bg-amber-500/20' },
  }
  const c = colors[color]

  return (
    <a
      href={doc.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-3 p-3 rounded-xl border ${c.border} ${c.bg} ${c.hover} transition-all duration-300 group`}
    >
      <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center ${c.text} flex-shrink-0`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-white truncate group-hover:text-uw-gold transition-colors">{doc.displayName}</p>
        <p className="text-xs text-gray-500">{doc.type === 'docx' ? 'Word Document' : 'PDF'}</p>
      </div>
      <svg className={`w-4 h-4 ${c.text} opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()

  const project = useMemo(() => students.find(s => s.slug === slug), [slug])
  const currentIndex = useMemo(() => students.findIndex(s => s.slug === slug), [slug])
  const prev = currentIndex > 0 ? students[currentIndex - 1] : null
  const next = currentIndex < students.length - 1 ? students[currentIndex + 1] : null

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Project not found</h1>
          <Link to="/projects" className="text-uw-gold hover:underline">← Back to Projects</Link>
        </div>
      </div>
    )
  }

  const hasLiveTool = !!project.liveToolUrl
  const hasReport = project.technicalReports && project.technicalReports.length > 0
  const hasDemo = !!project.demoRecordingUrl
  const hasHw2 = project.hw2Writeups && project.hw2Writeups.length > 0
  const hasCourseProject = hasLiveTool || hasReport || hasDemo

  const getEmbedUrl = (url) => {
    if (!url) return null
    const driveFileMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)
    if (driveFileMatch) return `https://drive.google.com/file/d/${driveFileMatch[1]}/preview`
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([^&\s]+)/)
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
    const loomMatch = url.match(/loom\.com\/share\/([^?]+)/)
    if (loomMatch) return `https://www.loom.com/embed/${loomMatch[1]}`
    return url
  }

  const demoEmbedUrl = getEmbedUrl(project.demoRecordingUrl)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link to="/projects" className="text-gray-500 hover:text-uw-gold transition-colors text-sm font-mono inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            All Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wider uppercase bg-uw-purple/10 text-uw-gold/70 border border-uw-purple/20">
              Section {project.section}
            </span>
            {hasLiveTool && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-400/70 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE TOOL
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-3">
            {project.projectTitle || 'Untitled Project'}
          </h1>
          <p className="text-xl text-gray-400">
            by <span className="text-uw-gold">{project.name}</span>
          </p>
        </motion.div>

        {/* ===== COURSE PROJECT — unified section ===== */}
        {hasCourseProject && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-uw-purple/30 to-transparent" />
              <h2 className="text-sm font-mono font-medium tracking-widest uppercase text-uw-gold/70">
                Course Project
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-uw-purple/30 to-transparent" />
            </div>

            {/* Live Tool Embed */}
            {hasLiveTool && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live Application
                  </h3>
                  <a
                    href={project.liveToolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-uw-gold transition-colors inline-flex items-center gap-1"
                  >
                    Open in new tab
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                <div className="glass rounded-2xl overflow-hidden glow-purple">
                  <div className="aspect-[16/10] relative bg-dark-900">
                    <iframe
                      src={project.liveToolUrl}
                      className="w-full h-full border-0"
                      title={`${project.projectTitle} - Live Tool`}
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Demo + Report side-by-side */}
            <div className={`grid gap-8 ${hasDemo && hasReport ? 'lg:grid-cols-2' : ''}`}>
              {/* Demo Recording */}
              {hasDemo && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Demo Recording
                  </h3>
                  <div className="glass rounded-2xl overflow-hidden">
                    <div className="aspect-video bg-dark-900">
                      {demoEmbedUrl && demoEmbedUrl !== project.demoRecordingUrl ? (
                        <iframe
                          src={demoEmbedUrl}
                          className="w-full h-full border-0"
                          title={`${project.projectTitle} - Demo`}
                          allowFullScreen
                          allow="autoplay; fullscreen"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <a
                            href={project.demoRecordingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-3 text-gray-400 hover:text-uw-gold transition-colors"
                          >
                            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm font-medium">Watch Demo Recording →</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Technical Report */}
              {hasReport && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Technical Report
                  </h3>
                  <div className="flex flex-col gap-2">
                    {project.technicalReports.map((doc, i) => (
                      <DocLink key={i} doc={doc} color="blue" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* ===== HW2 TUTORIAL — separate section with rich metadata ===== */}
        {hasHw2 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-amber-500/30 to-transparent" />
              <h2 className="text-sm font-mono font-medium tracking-widest uppercase text-amber-400/70">
                HW2: Agent / Skills Tutorial
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-amber-500/30 to-transparent" />
            </div>

            {/* HW2 metadata card */}
            {project.hw2Meta && (
              <div className="glass rounded-2xl p-6 mb-5 border border-amber-500/10">
                <h3 className="text-xl font-bold text-white mb-1">{project.hw2Meta.agentName}</h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{project.hw2Meta.tagline}</p>

                {/* Tech details grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                  {/* Platform */}
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
                    <svg className="w-4 h-4 text-orange-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Platform</p>
                      <p className="text-xs text-white font-medium">{project.hw2Meta.techStack}</p>
                    </div>
                  </div>

                  {/* LLM */}
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
                    <svg className="w-4 h-4 text-violet-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">LLM</p>
                      <p className="text-xs text-white font-medium">{project.hw2Meta.llmUsed}</p>
                    </div>
                  </div>

                  {/* MCP */}
                  {project.hw2Meta.usesMcp && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                      <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">Protocol</p>
                        <p className="text-xs text-cyan-300 font-medium">Uses MCP</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Theme tags */}
                {project.hw2Meta.themeTags && project.hw2Meta.themeTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.hw2Meta.themeTags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-500/8 text-amber-400/70 border border-amber-500/15">
                        {tag}
                      </span>
                    ))}
                    {project.hw2Meta.integrations && project.hw2Meta.integrations.map((integ, i) => (
                      <span key={`int-${i}`} className="px-2 py-0.5 rounded text-[10px] font-medium bg-purple-500/8 text-purple-400/70 border border-purple-500/15">
                        {integ}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tutorial documents */}
            <div className="flex flex-col gap-2">
              {project.hw2Writeups.map((doc, i) => (
                <DocLink key={i} doc={doc} color="amber" />
              ))}
            </div>
          </motion.section>
        )}

        {/* Prev/Next navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="border-t border-white/5 pt-10 mt-16"
        >
          <div className="flex justify-between">
            {prev ? (
              <Link to={`/project/${prev.slug}`} className="group text-left">
                <p className="text-xs text-gray-600 mb-1 font-mono">← Previous</p>
                <p className="text-sm text-gray-400 group-hover:text-uw-gold transition-colors truncate max-w-[200px] sm:max-w-xs">
                  {prev.projectTitle || prev.name}
                </p>
              </Link>
            ) : <div />}
            {next ? (
              <Link to={`/project/${next.slug}`} className="group text-right">
                <p className="text-xs text-gray-600 mb-1 font-mono">Next →</p>
                <p className="text-sm text-gray-400 group-hover:text-uw-gold transition-colors truncate max-w-[200px] sm:max-w-xs">
                  {next.projectTitle || next.name}
                </p>
              </Link>
            ) : <div />}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

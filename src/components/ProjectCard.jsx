import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const techColors = {
  'Claude Code Skill': { bg: 'bg-orange-500/10', text: 'text-orange-400/90', border: 'border-orange-500/20' },
  'n8n Workflow': { bg: 'bg-pink-500/10', text: 'text-pink-400/90', border: 'border-pink-500/20' },
  'Google Opal Agent': { bg: 'bg-blue-500/10', text: 'text-blue-400/90', border: 'border-blue-500/20' },
  'Gemini CLI Skill': { bg: 'bg-cyan-500/10', text: 'text-cyan-400/90', border: 'border-cyan-500/20' },
  'OpenAI Codex CLI': { bg: 'bg-green-500/10', text: 'text-green-400/90', border: 'border-green-500/20' },
  'Custom Python Agent': { bg: 'bg-yellow-500/10', text: 'text-yellow-400/90', border: 'border-yellow-500/20' },
  'LangGraph Agent': { bg: 'bg-teal-500/10', text: 'text-teal-400/90', border: 'border-teal-500/20' },
  'Supabase Edge Functions': { bg: 'bg-emerald-500/10', text: 'text-emerald-400/90', border: 'border-emerald-500/20' },
  'Custom Agent': { bg: 'bg-gray-500/10', text: 'text-gray-400/90', border: 'border-gray-500/20' },
}

export default function ProjectCard({ project, index, mode = 'course-project' }) {
  const hasLiveTool = !!project.liveToolUrl
  const hasReport = project.technicalReports && project.technicalReports.length > 0
  const hasDemo = !!project.demoRecordingUrl
  const isHw2Mode = mode === 'hw2'
  const isHw1Mode = mode === 'hw1-website'
  const hw2 = project.hw2Meta || {}

  const accentGradient = isHw2Mode
    ? 'from-amber-500 via-amber-500/60 to-amber-300'
    : isHw1Mode
      ? 'from-cyan-500 via-cyan-500/60 to-teal-300'
      : 'from-uw-purple via-uw-purple/60 to-uw-gold'

  const tc = isHw2Mode && hw2.techStack
    ? (techColors[hw2.techStack] || techColors['Custom Agent'])
    : null

  // HW1 cards link externally to the student's website
  if (isHw1Mode) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: (index % 8) * 0.04 }}
      >
        <a
          href={project.hw1WebsiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group block glass rounded-xl overflow-hidden hover:border-cyan-500/30 transition-all duration-500 h-full"
        >
          {/* Thumbnail */}
          {project.hw1ThumbnailPath && (
            <div className="aspect-[16/10] overflow-hidden bg-gray-900">
              <img
                src={project.hw1ThumbnailPath}
                alt={`${project.name}'s website`}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          )}

          <div className="p-4">
            {/* Section badge */}
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[9px] font-mono font-medium tracking-wider uppercase bg-cyan-500/10 text-cyan-400/70 border border-cyan-500/20">
                Section {project.section}
              </span>
              <span className="text-[9px] font-mono text-cyan-400/50">HW1</span>
            </div>

            {/* Student name */}
            <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors duration-300 mb-1">
              {project.name}
            </p>

            {/* Tagline */}
            {project.hw1Tagline && (
              <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                {project.hw1Tagline}
              </p>
            )}
          </div>
        </a>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
    >
      <Link
        to={`/project/${project.slug}`}
        className="group block glass rounded-2xl overflow-hidden hover:border-uw-purple/30 transition-all duration-500 hover:glow-purple h-full"
      >
        {/* Top accent bar */}
        <div className={`h-1 bg-gradient-to-r ${accentGradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />

        {/* Screenshot thumbnail */}
        {!isHw2Mode && project.liveToolThumbnail && (
          <div className="aspect-[16/10] overflow-hidden bg-gray-900/50">
            <img
              src={project.liveToolThumbnail}
              alt={`${project.cleanProjectName || project.projectTitle} screenshot`}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
        )}

        <div className={project.liveToolThumbnail && !isHw2Mode ? 'p-4' : 'p-6'}>
          {/* Section badge + live indicator */}
          <div className="flex items-center justify-between mb-4">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-medium tracking-wider uppercase bg-uw-purple/10 text-uw-gold/70 border border-uw-purple/20">
              Section {project.section}
            </span>
            {!isHw2Mode && hasLiveTool && (
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-uw-gold transition-colors duration-300 mb-1 line-clamp-2">
            {isHw2Mode
              ? (hw2.agentName || 'HW2 Tutorial')
              : (project.cleanProjectName || project.projectTitle || 'Untitled Project')}
          </h3>

          {/* Tagline */}
          {isHw2Mode && hw2.tagline && (
            <p className="text-xs text-gray-400 mb-2 line-clamp-2 leading-relaxed">
              {hw2.tagline}
            </p>
          )}
          {!isHw2Mode && project.tagline && (
            <p className="text-xs text-gray-400 mb-2 line-clamp-2 leading-relaxed">
              {project.tagline}
            </p>
          )}

          {/* Student name */}
          <p className="text-sm text-gray-500 mb-4">
            {project.name}
          </p>

          {/* Content badges */}
          <div className="flex flex-wrap gap-1.5">
            {isHw2Mode ? (
              <>
                {hw2.techStack && tc && (
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${tc.bg} ${tc.text} ${tc.border} border`}>
                    {hw2.techStack}
                  </span>
                )}
                {hw2.llmUsed && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-violet-500/10 text-violet-400/80 border border-violet-500/20">
                    {hw2.llmUsed.split(',')[0].trim()}
                  </span>
                )}
                {hw2.usesMcp && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-cyan-500/10 text-cyan-400/80 border border-cyan-500/20">
                    MCP
                  </span>
                )}
              </>
            ) : (
              <>
                {hasLiveTool && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20">
                    Live Tool
                  </span>
                )}
                {hasDemo && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-purple-500/10 text-purple-400/80 border border-purple-500/20">
                    Demo
                  </span>
                )}
                {hasReport && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-blue-500/10 text-blue-400/80 border border-blue-500/20">
                    Report
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Hover arrow */}
        <div className="px-6 pb-5 flex justify-end">
          <span className="text-gray-600 group-hover:text-uw-gold group-hover:translate-x-1 transition-all duration-300 text-sm">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

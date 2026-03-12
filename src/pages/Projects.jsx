import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import students from '../data/students.json'

const VIZ_URL = 'https://visualization-app.vercel.app/'

export default function Projects() {
  const [search, setSearch] = useState('')
  const [sectionFilter, setSectionFilter] = useState('all')
  const [contentFilter, setContentFilter] = useState('course-project')
  const [hw1View, setHw1View] = useState('grid') // 'grid' or '3d'

  const filtered = useMemo(() => {
    return students.filter(s => {
      // Search — matches name, project title, tagline, keywords, hw1 tagline, hw2 meta
      if (search) {
        const q = search.toLowerCase()
        const hw2Name = s.hw2Meta ? (s.hw2Meta.agentName || '').toLowerCase() : ''
        const hw2Tags = s.hw2Meta ? (s.hw2Meta.themeTags || []).join(' ').toLowerCase() : ''
        const hw2Tech = s.hw2Meta ? (s.hw2Meta.techStack || '').toLowerCase() : ''
        const matches = s.name.toLowerCase().includes(q) ||
          (s.projectTitle || '').toLowerCase().includes(q) ||
          (s.cleanProjectName || '').toLowerCase().includes(q) ||
          (s.tagline || '').toLowerCase().includes(q) ||
          (s.hw1Tagline || '').toLowerCase().includes(q) ||
          (s.keywords || []).some(kw => kw.toLowerCase().includes(q)) ||
          hw2Name.includes(q) || hw2Tags.includes(q) || hw2Tech.includes(q)
        if (!matches) return false
      }
      // Section
      if (sectionFilter !== 'all' && sectionFilter !== 'every' && s.section !== sectionFilter) return false
      // Content type — exclusive filtering
      if (contentFilter === 'course-project') {
        const hasCourse = s.liveToolUrl || (s.technicalReports && s.technicalReports.length > 0) || s.demoRecordingUrl
        if (!hasCourse) return false
      }
      if (contentFilter === 'live' && !s.liveToolUrl) return false
      if (contentFilter === 'hw2' && (!s.hw2Writeups || s.hw2Writeups.length === 0)) return false
      if (contentFilter === 'hw1-website') {
        if (!s.hw1WebsiteUrl) return false
        if (sectionFilter !== 'every' && !s.consent?.hw1_website) return false
      }
      if (contentFilter === 'every') {
        // No content filtering, show everyone
      }
      return true
    })
  }, [search, sectionFilter, contentFilter])

  const filterButtons = [
    { key: 'course-project', label: 'Course Projects' },
    { key: 'live', label: 'With Live Tools' },
    { key: 'hw1-website', label: 'HW1 Websites' },
    { key: 'hw2', label: 'HW2 Tutorials' },
    { key: 'every', label: 'Every Student' },
  ]

  const cardMode = contentFilter === 'hw2' ? 'hw2' : contentFilter === 'hw1-website' ? 'hw1-website' : 'course-project'
  const isHw1Grid = contentFilter === 'hw1-website'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-uw-gold font-mono text-sm tracking-widest uppercase mb-3">Gallery</p>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Student Projects
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Browse all projects from MSIS 549. Filter by section, project type,
            or search for a specific student.
          </p>
        </motion.div>

        {/* Filters bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-4 md:p-6 mb-10 sticky top-20 z-30"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name, project, or keyword..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-uw-purple/50 focus:ring-1 focus:ring-uw-purple/30 transition-all"
              />
            </div>

            {/* Section filter */}
            <div className="flex gap-1 p-1 rounded-xl bg-white/5">
              {['every', 'all', 'A', 'B'].map(sec => (
                <button
                  key={sec}
                  onClick={() => setSectionFilter(sec)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    sectionFilter === sec
                      ? 'bg-uw-purple text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {sec === 'every' ? 'Everyone' : sec === 'all' ? 'All' : `Section ${sec}`}
                </button>
              ))}
            </div>
          </div>

          {/* Content type filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {filterButtons.map(btn => (
              <button
                key={btn.key}
                onClick={() => setContentFilter(btn.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 border ${
                  contentFilter === btn.key
                    ? 'border-uw-gold/30 bg-uw-gold/10 text-uw-gold'
                    : 'border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10'
                }`}
              >
                {btn.label}
              </button>
            ))}
            <span className="ml-auto text-xs text-gray-600 self-center font-mono">
              {filtered.length} project{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
        </motion.div>

        {/* HW1 View Toggle */}
        {isHw1Grid && (
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-1 p-1 rounded-lg bg-white/5">
              <button
                onClick={() => setHw1View('grid')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  hw1View === 'grid' ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Grid View
              </button>
              <button
                onClick={() => setHw1View('3d')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  hw1View === '3d' ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                3D Visualization
              </button>
            </div>
            {hw1View === '3d' && (
              <a
                href={VIZ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono text-cyan-400/60 hover:text-cyan-300 transition-colors"
              >
                Open fullscreen ↗
              </a>
            )}
          </div>
        )}

        {/* 3D Visualization iframe */}
        {isHw1Grid && hw1View === '3d' ? (
          <div className="glass rounded-2xl overflow-hidden" style={{ height: '75vh' }}>
            <iframe
              src={VIZ_URL}
              title="3D Website Visualization"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            />
          </div>
        ) : (
          /* Grid */
          filtered.length > 0 ? (
            <div className={isHw1Grid
              ? 'grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
              : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-5'
            }>
              {filtered.map((project, i) => (
                <ProjectCard key={`${contentFilter}-${project.slug}`} project={project} index={i} mode={cardMode} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No projects match your filters.</p>
              <button
                onClick={() => { setSearch(''); setSectionFilter('all'); setContentFilter('course-project') }}
                className="mt-4 text-uw-gold text-sm hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )
        )}
      </div>
    </motion.div>
  )
}

import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import students from '../data/students.json'

export default function FeaturedProjects() {
  // Get students with live tool URLs for the featured section
  const featuredPool = useMemo(() => {
    return students.filter(s => s.liveToolUrl && s.projectTitle)
  }, [])

  const [featured, setFeatured] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    // Pick 5 random projects
    const shuffled = [...featuredPool].sort(() => Math.random() - 0.5)
    setFeatured(shuffled.slice(0, 5))
  }, [featuredPool])

  useEffect(() => {
    if (featured.length === 0) return
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % featured.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [featured])

  if (featured.length === 0) return null

  const active = featured[activeIndex]

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-uw-gold font-mono text-sm tracking-widest uppercase mb-3">Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-16">
            Student Spotlight
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Project selector - left sidebar */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {featured.map((project, i) => (
              <motion.button
                key={project.slug}
                onClick={() => setActiveIndex(i)}
                className={`text-left p-4 rounded-xl transition-all duration-500 border ${
                  i === activeIndex
                    ? 'glass border-uw-purple/30 glow-purple'
                    : 'border-transparent hover:bg-white/[0.02]'
                }`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    i === activeIndex ? 'bg-uw-gold scale-125' : 'bg-gray-600'
                  }`} />
                  <div className="min-w-0">
                    <p className={`font-medium truncate transition-colors ${
                      i === activeIndex ? 'text-white' : 'text-gray-500'
                    }`}>
                      {project.cleanProjectName || project.projectTitle}
                    </p>
                    <p className={`text-sm truncate transition-colors ${
                      i === activeIndex ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {project.name}
                    </p>
                  </div>
                </div>
                {/* Progress bar for active */}
                {i === activeIndex && (
                  <motion.div
                    className="mt-3 h-0.5 bg-uw-purple/30 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-uw-purple to-uw-gold"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 6, ease: 'linear' }}
                      key={activeIndex}
                    />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Preview - right side */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl overflow-hidden glow-purple"
              >
                {/* Iframe preview */}
                <div className="aspect-video relative bg-dark-900 overflow-hidden">
                  {active.liveToolUrl && (
                    <iframe
                      src={active.liveToolUrl}
                      className="w-full h-full border-0"
                      title={active.projectTitle}
                      sandbox="allow-scripts allow-same-origin allow-popups"
                      loading="lazy"
                    />
                  )}
                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-900/90 to-transparent" />
                </div>

                {/* Info bar */}
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{active.cleanProjectName || active.projectTitle}</h3>
                    {active.tagline && (
                      <p className="text-gray-500 text-xs mt-0.5">{active.tagline}</p>
                    )}
                    <p className="text-gray-400 text-sm mt-1">by {active.name} · Section {active.section}</p>
                  </div>
                  <Link
                    to={`/project/${active.slug}`}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-uw-purple to-uw-purple/80 text-white text-sm font-medium hover:from-uw-purple hover:to-uw-gold/60 transition-all duration-300 whitespace-nowrap"
                  >
                    View Project →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

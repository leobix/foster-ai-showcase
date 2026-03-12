import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BackgroundBoxes from '../components/BackgroundBoxes'
import FeaturedProjects from '../components/FeaturedProjects'
import StatsBar from '../components/StatsBar'
import AboutCourse from '../components/AboutCourse'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Isometric thumbnail grid background */}
        <div
          className="absolute inset-0 z-0 overflow-hidden"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%)',
          }}
        >
          <BackgroundBoxes />
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/40 via-transparent to-dark-950 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-uw-purple/5 via-transparent to-uw-gold/5 z-[1]" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8">
              <span className="w-2 h-2 rounded-full bg-uw-gold animate-pulse" />
              <span className="text-sm text-gray-400 font-mono">
                University of Washington · Foster School of Business
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black text-white mb-6 tracking-tight"
          >
            <span className="block">Foster School</span>
            <span className="block text-gradient">AI Showcase</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Explore real AI-powered tools built by MSIS 549 students.
            From autonomous agents to intelligent systems — this is the future, built by students.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/projects"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-uw-purple to-uw-purple/80 text-white font-semibold text-lg hover:from-uw-purple hover:to-uw-gold/60 transition-all duration-500 hover:shadow-lg hover:shadow-uw-purple/20"
            >
              Explore Projects
            </Link>
            <a
              href="#featured"
              className="px-8 py-4 rounded-xl glass text-gray-300 font-semibold text-lg hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              Watch Highlights
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-uw-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Featured Projects */}
      <div id="featured">
        <FeaturedProjects />
      </div>

      {/* About */}
      <AboutCourse />

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to explore?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Browse the full gallery of student projects, filter by section,
              and interact with live AI tools built from scratch.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-uw-purple to-uw-gold text-white font-semibold text-lg hover:shadow-lg hover:shadow-uw-purple/20 transition-all duration-500"
            >
              View All Projects
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

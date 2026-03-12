import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function AboutCourse() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-uw-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-uw-gold font-mono text-sm tracking-widest uppercase mb-3">About the Course</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              MSIS 549
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                In MSIS 549 at the University of Washington's Foster School of Business,
                students explored the cutting edge of Generative AI and Agentic Systems —
                building real tools that solve real problems.
              </p>
              <p>
                From autonomous agents to intelligent dashboards, each student
                conceived, designed, and shipped a fully functional AI-powered application
                over the course of the quarter, culminating in the <span className="text-uw-gold">Agentic Fair</span> —
                a live showcase with industry judges and alumni.
              </p>
              <p>
                This site celebrates their work. Every project you see here was built
                from scratch by a student, demonstrating what's possible when
                business acumen meets AI engineering.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-uw-purple to-uw-purple/80 text-white font-medium hover:from-uw-purple hover:to-uw-gold/60 transition-all duration-300"
              >
                Explore All Projects
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Right - Instructor card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 glow-purple">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-uw-purple to-uw-gold flex items-center justify-center text-2xl font-bold text-white">
                  LR
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Leonardo Rizzuto</h3>
                  <p className="text-gray-400 text-sm">Instructor, MSIS 549</p>
                  <p className="text-uw-gold text-sm">Foster School of Business</p>
                </div>
              </div>

              <div className="glass rounded-xl p-5 mb-6">
                <h4 className="font-mono text-xs text-uw-gold tracking-wider uppercase mb-3">Course Focus</h4>
                <div className="flex flex-wrap gap-2">
                  {['Generative AI', 'Agentic Systems', 'AI Product Design', 'Prompt Engineering', 'LLM Applications', 'Responsible AI'].map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-uw-purple/10 text-uw-gold/80 border border-uw-purple/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <h4 className="font-mono text-xs text-uw-gold tracking-wider uppercase mb-3">University of Washington</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Michael G. Foster School of Business · Master of Science in Information Systems
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

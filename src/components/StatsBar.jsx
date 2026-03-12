import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import students from '../data/students.json'

function AnimatedNumber({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const animate = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [inView, value])

  return <span ref={ref}>{display}{suffix}</span>
}

export default function StatsBar() {
  const totalStudents = students.length
  const liveTools = students.filter(s => s.liveToolUrl).length
  const sections = 2

  const stats = [
    { label: 'Student Projects', value: totalStudents, suffix: '+' },
    { label: 'Live AI Tools', value: liveTools, suffix: '' },
    { label: 'Course Sections', value: sections, suffix: '' },
    { label: 'Weeks of Building', value: 10, suffix: '' },
  ]

  return (
    <section className="py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

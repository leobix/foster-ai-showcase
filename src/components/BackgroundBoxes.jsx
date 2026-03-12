import { useMemo } from 'react'
import { motion } from 'framer-motion'
import students from '../data/students.json'

// Larger grid to fill the viewport after the isometric transform
// The skew+scale shrinks things significantly, so we need a big pre-transform area
const ROWS = 30
const COLS = 20

export default function BackgroundBoxes({ className = '' }) {
  const allThumbnails = useMemo(() => {
    const thumbs = []
    students.forEach(student => {
      if (student.hw1ThumbnailPath) {
        thumbs.push(student.hw1ThumbnailPath)
      }
      if (student.liveToolThumbnail) {
        thumbs.push(student.liveToolThumbnail)
      }
    })
    // Shuffle for visual variety on each visit
    return thumbs.sort(() => 0.5 - Math.random())
  }, [])

  // Build grid, cycling through thumbnails when we exceed the count
  const grid = useMemo(() => {
    return Array.from({ length: ROWS }, (_, i) =>
      Array.from({ length: COLS }, (_, j) => {
        const idx = (i * COLS + j) % allThumbnails.length
        return allThumbnails[idx]
      })
    )
  }, [allThumbnails])

  return (
    <div
      style={{
        transform:
          'translate(-40%, -60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)',
      }}
      className={`absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-4 ${className}`}
      aria-hidden="true"
    >
      {grid.map((row, i) => (
        <div key={`row-${i}`} className="relative border-l border-slate-700/40">
          {row.map((src, j) => (
            <motion.div
              key={`cell-${i}-${j}`}
              className="relative w-[120px] h-[80px] border-r border-t border-slate-700/40 overflow-hidden"
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center top',
              }}
              whileHover={{
                scale: 1.15,
                zIndex: 10,
                filter: 'brightness(1.6)',
                boxShadow: '0 0 24px rgba(75, 46, 131, 0.5)',
                transition: { duration: 0.2 },
              }}
            >
              {/* Light overlay to dim thumbnails so hero text stays readable */}
              <div className="absolute inset-0 bg-dark-950/40 pointer-events-none" />

              {/* Grid cross markers on alternating cells */}
              {j % 2 === 0 && i % 2 === 0 && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="pointer-events-none absolute -left-[22px] -top-[14px] h-6 w-10 stroke-[1px] text-slate-700/30"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m6-6H6"
                  />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}

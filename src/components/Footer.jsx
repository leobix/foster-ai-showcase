export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-uw-purple to-uw-gold flex items-center justify-center text-white font-bold text-xs">
              AI
            </div>
            <div>
              <p className="text-sm text-gray-400">
                Foster School AI Showcase
              </p>
              <p className="text-xs text-gray-600">
                MSIS 549 · University of Washington · {new Date().getFullYear()}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-600 text-center md:text-right">
            Built with student consent. Only shared deliverables appear on this site.
          </p>
        </div>
      </div>
    </footer>
  )
}

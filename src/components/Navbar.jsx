export default function Navbar() {
  return (
    <header className="
      sticky top-0 z-40
      backdrop-blur-md bg-slate-900/60
      border-b border-white/10
    ">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-block h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
          <h1 className="font-semibold tracking-tight">KanbanFlow</h1>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400">
          <span className="px-2 py-1 rounded bg-slate-800/60 border border-white/10">100% Frontend</span>
          <span className="px-2 py-1 rounded bg-slate-800/60 border border-white/10">Estado local</span>
        </div>
      </div>
    </header>
  )
}

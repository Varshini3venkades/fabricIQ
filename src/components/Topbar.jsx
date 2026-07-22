export default function Topbar({ mode, setMode, view }) {
  return (
    <header className="glass sticky top-0 z-30 border-b border-ink-100 px-6 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-pop">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
          </svg>
        </div>
        <div className="leading-tight">
          <h1 className="font-display text-lg font-extrabold text-ink-900">FabricIQ</h1>
          <p className="text-[10px] font-mono text-ink-500 tracking-wide uppercase -mt-0.5">
            Inspect · Analyze · Approve · Ship
          </p>
        </div>
      </div>

      {view === "dashboard" && (
        <div className="hidden sm:inline-flex bg-ink-100 rounded-xl2 p-1">
          {["upload", "live"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`font-display text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${
                mode === m ? "bg-white text-brand-600 shadow-card" : "text-ink-500 hover:text-ink-900"
              }`}
            >
              {m === "upload" ? "Upload" : "Live Feed"}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-ink-100 hover:bg-ink-100/80 flex items-center justify-center relative">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#334155" strokeWidth="2">
            <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-reject" />
        </button>
        <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center font-display text-sm font-bold">
          IO
        </div>
      </div>
    </header>
  );
}

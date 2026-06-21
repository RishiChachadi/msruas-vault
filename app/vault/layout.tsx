export default function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-cyan-400/30">
      {/* Sticky HUD Header */}
      <header className="border-b border-white/10 py-4 px-8 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <span className="font-mono font-bold tracking-tight flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
          MSRUAS_VAULT // WORKSPACE
        </span>
        <span className="text-xs text-cyan-400 font-mono border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 rounded">
          FOCUS_MODE_ACTIVE
        </span>
      </header>
      
      {/* Main Content Area */}
      <main className="relative z-10">{children}</main>
      
      {/* Subtle background glow to match the theme */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black"></div>
    </div>
  );
}
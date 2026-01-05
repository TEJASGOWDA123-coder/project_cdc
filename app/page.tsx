import Link from "next/link"
import { ArrowRight, User, Shield, Lock, CheckCircle2, Globe, Server, Database } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050914] relative overflow-hidden selection:bg-blue-500/30">
      {/* Immersive Atmospheric Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse delay-1000" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Navigation Header Prototype */}
      <header className="fixed top-0 left-0 w-full z-50 p-8 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl pointer-events-auto">
          <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">Network Sovereign Hub</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 z-10 relative">
        <div className="text-center mb-20 space-y-8 max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
            <Server className="h-3.5 w-3.5" /> CDC Infrastructure Protocol 4.0
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.85] uppercase">
            Complaint <br />
            <span className="text-blue-600">Management</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-bold leading-relaxed tracking-tight">
            A sovereign gateway for institutional issue tracking. Select an encrypted workspace to initialize protocol.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 w-full max-w-7xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          {/* Student Card */}
          <Link href="/student" className="group">
            <div className="h-full p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-blue-500/30 transition-all duration-500 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl group-hover:bg-blue-600/10 transition-colors" />
              <div className="h-24 w-24 mb-10 rounded-3xl bg-slate-900 border border-white/5 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-2xl relative z-10">
                <User className="h-12 w-12" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase relative z-10">Student Portal</h2>
              <p className="text-slate-400 mb-10 font-bold leading-relaxed relative z-10">Submit help requests and track real-time resolution buffer.</p>
              <div className="mt-auto px-8 py-4 rounded-2xl bg-white/10 text-white text-xs font-black uppercase tracking-[0.2em] group-hover:bg-blue-600 transition-all relative z-10">
                <span className="flex items-center gap-3">Initialize Portal <ArrowRight className="h-4 w-4" /></span>
              </div>
            </div>
          </Link>

          {/* Admin Card */}
          <Link href="/dashboard/admin" className="group">
            <div className="h-full p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-blue-500/30 transition-all duration-500 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl group-hover:bg-blue-600/10 transition-colors" />
              <div className="h-24 w-24 mb-10 rounded-3xl bg-slate-900 border border-white/5 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-2xl relative z-10">
                <Shield className="h-12 w-12" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase relative z-10">Admin Console</h2>
              <p className="text-slate-400 mb-10 font-bold leading-relaxed relative z-10">Manage regional requests and coordinate team resolutions.</p>
              <div className="mt-auto px-8 py-4 rounded-2xl bg-white/10 text-white text-xs font-black uppercase tracking-[0.2em] group-hover:bg-blue-600 transition-all relative z-10">
                <span className="flex items-center gap-3">Access Console <ArrowRight className="h-4 w-4" /></span>
              </div>
            </div>
          </Link>

          {/* Super Admin Card */}
          <Link href="/dashboard/super-admin" className="group">
            <div className="h-full p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-blue-500/30 transition-all duration-500 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl group-hover:bg-blue-600/10 transition-colors" />
              <div className="h-24 w-24 mb-10 rounded-3xl bg-slate-900 border border-white/5 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-2xl relative z-10">
                <Database className="h-12 w-12" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase relative z-10">Super Admin</h2>
              <p className="text-slate-400 mb-10 font-bold leading-relaxed relative z-10">System-wide oversight, audit metrics, and global analytics.</p>
              <div className="mt-auto px-8 py-4 rounded-2xl bg-white/10 text-white text-xs font-black uppercase tracking-[0.2em] group-hover:bg-blue-600 transition-all relative z-10">
                <span className="flex items-center gap-3">Enter Registry <ArrowRight className="h-4 w-4" /></span>
              </div>
            </div>
          </Link>
        </div>
      </main>

      <footer className="p-12 text-center z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">
            &copy; 2026 CDC Support Infrastructure &bull; All Protocols Authenticated
          </p>
          <div className="flex items-center gap-8 opacity-40">
            <div className="flex items-center gap-2 text-white">
              <Globe className="h-3 w-3" /> <span className="text-[9px] font-black uppercase">Global Node</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Lock className="h-3 w-3" /> <span className="text-[9px] font-black uppercase">SSL Protocol</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

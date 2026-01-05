
import Link from "next/link"
import { ArrowRight, User, Shield, Lock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative overflow-hidden">
      {/* Premium background pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

      <main className="flex-1 flex flex-col items-center justify-center p-4 z-10">
        <div className="text-center mb-16 space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
            <CheckCircle2 className="h-3 w-3" /> Managed Support System
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            CDC Complaint <span className="text-blue-600">Management</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            A refined, streamlined portal for issue tracking and resolution.
            Select your professional workspace to continue.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl">
          {/* Student Card */}
          <Link href="/student" className="group">
            <div className="h-full p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-center text-center">
              <div className="h-20 w-20 mb-8 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <User className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Student Portal</h2>
              <p className="text-slate-500 mb-8 font-medium">Submit help requests and track real-time resolution progress.</p>
              <div className="mt-auto inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                Enter Portal <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>

          {/* Admin Card */}
          <Link href="/dashboard/admin" className="group">
            <div className="h-full p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-center text-center">
              <div className="h-20 w-20 mb-8 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <Shield className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Admin Console</h2>
              <p className="text-slate-500 mb-8 font-medium">Manage department requests and coordinate team resolutions.</p>
              <div className="mt-auto inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                Enter Dashboard <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>

          {/* Super Admin Card */}
          <Link href="/dashboard/super-admin" className="group">
            <div className="h-full p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-center text-center">
              <div className="h-20 w-20 mb-8 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <Lock className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Super Admin</h2>
              <p className="text-slate-500 mb-8 font-medium">System-wide oversight, audit logs, and global analytics.</p>
              <div className="mt-auto inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                Enter System <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>
        </div>
      </main>

      <footer className="p-10 text-center border-t border-slate-200 bg-white z-10">
        <p className="text-slate-400 text-sm font-medium uppercase tracking-[0.2em]">&copy; 2026 CDC Support Infrastructure</p>
      </footer>
    </div>
  )
}

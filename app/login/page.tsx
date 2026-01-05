
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, User, Shield, ArrowRight, Loader2, AlertCircle, ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
    const [formData, setFormData] = useState({ username: "", password: "" })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            const data = await res.json()

            if (data.success) {
                if (data.role === 'SUPER_ADMIN') {
                    router.push('/dashboard/super-admin')
                } else {
                    router.push('/dashboard/admin')
                }
            } else {
                setError(data.error || "Access Denied")
            }
        } catch (err) {
            setError("Security protocol failure. Retry in 5s.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-[#050914] relative overflow-hidden selection:bg-blue-500/30">
            {/* Atmospheric Background Geometry */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[130px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[130px] rounded-full animate-pulse delay-1000" />
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            </div>

            <header className="z-10 p-10 flex justify-between items-center">
                <Link href="/" className="group flex items-center gap-4 text-slate-400 hover:text-white transition-all">
                    <div className="h-12 w-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all shadow-2xl">
                        <ChevronLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 group-hover:opacity-100 transition-opacity">Abort Access</span>
                </Link>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-6 z-10 -mt-24">
                <div className="w-full max-w-[520px] animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <div className="text-center mb-12 space-y-6">
                        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2 animate-bounce-subtle">
                            <Shield className="h-3.5 w-3.5" /> Secure Authentication Buffer
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                            Executive <br /><span className="text-blue-600">Gateway</span>
                        </h1>
                        <p className="text-slate-400 font-bold text-lg leading-relaxed max-w-sm mx-auto">
                            Identify your clearance level to access the CDC Support Registry.
                        </p>
                    </div>

                    <div className="relative group">
                        {/* Decorative glow behind card */}
                        <div className="absolute inset-0 bg-blue-600/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <Card className="border border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.6)] rounded-[3.5rem] overflow-hidden bg-white/[0.03] backdrop-blur-3xl relative z-10">
                            <CardContent className="p-16 space-y-12">
                                <form onSubmit={handleSubmit} className="space-y-10">
                                    {error && (
                                        <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-3xl flex items-start gap-4 text-rose-400 animate-in shake-in duration-300">
                                            <AlertCircle className="h-6 w-6 flex-shrink-0" />
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1 text-rose-300">Access Violation</p>
                                                <p className="text-sm font-bold">{error}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-8">
                                        <div className="group/input space-y-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6 group-focus-within/input:text-blue-500 transition-colors">
                                                Registry Identifier
                                            </label>
                                            <div className="relative">
                                                <div className="absolute left-8 top-1/2 -translate-y-1/2 flex items-center justify-center">
                                                    <User className="h-6 w-6 text-slate-500 group-focus-within/input:text-blue-500 transition-all duration-300" />
                                                </div>
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full h-20 bg-white/5 border border-white/5 rounded-[2rem] pl-20 pr-8 focus:bg-white/10 focus:border-blue-500/30 focus:outline-none focus:ring-8 focus:ring-blue-500/5 transition-all font-black text-lg text-white placeholder:text-slate-600 tracking-tight"
                                                    placeholder="ALPHA-ID"
                                                    value={formData.username}
                                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="group/input space-y-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6 group-focus-within/input:text-blue-500 transition-colors">
                                                Encrypted Keyphrase
                                            </label>
                                            <div className="relative">
                                                <div className="absolute left-8 top-1/2 -translate-y-1/2 flex items-center justify-center">
                                                    <Lock className="h-6 w-6 text-slate-500 group-focus-within/input:text-blue-500 transition-all duration-300" />
                                                </div>
                                                <input
                                                    type="password"
                                                    required
                                                    className="w-full h-20 bg-white/5 border border-white/5 rounded-[2rem] pl-20 pr-8 focus:bg-white/10 focus:border-blue-500/30 focus:outline-none focus:ring-8 focus:ring-blue-500/5 transition-all font-black text-lg text-white placeholder:text-slate-600 tracking-widest font-sans"
                                                    placeholder="••••••••"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full h-24 rounded-[2.2rem] bg-blue-600 hover:bg-black text-white font-black uppercase tracking-[0.4em] text-xs shadow-2xl shadow-blue-600/20 group/btn transition-all active:scale-[0.98] border border-blue-500/50 hover:border-white/20"
                                    >
                                        {loading ? (
                                            <Loader2 className="h-8 w-8 animate-spin" />
                                        ) : (
                                            <span className="flex items-center justify-center gap-4 relative">
                                                Initialize Access <ArrowRight className="h-6 w-6 group-hover/btn:translate-x-2 transition-transform" />
                                            </span>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                            <div className="bg-white/5 backdrop-blur-md p-8 text-center border-t border-white/5">
                                <p className="text-[10px] text-slate-500 font-black tracking-[0.5em] uppercase">
                                    CDC Global Registry &bull; NHCE-Security
                                </p>
                            </div>
                        </Card>
                    </div>
                </div>
            </main>

            <footer className="p-12 text-center z-10 mt-auto">
                <div className="flex flex-col items-center gap-6 opacity-30">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-500 to-transparent" />
                    <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.6em]">
                        Standard Institutional Protocol Active
                    </p>
                </div>
            </footer>
        </div>
    )
}

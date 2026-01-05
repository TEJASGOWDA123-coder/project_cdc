
"use client"

import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

interface HeaderProps {
    title: string
}

export function Header({ title }: HeaderProps) {
    const router = useRouter()

    const handleLogout = async () => {
        // Simple logout by clearing the cookie via API
        await fetch('/api/logout', { method: 'POST' })
        router.push('/')
        router.refresh()
    }

    return (
        <header className="h-20 flex items-center justify-between px-10 bg-white/[0.03] backdrop-blur-3xl border-b border-white/5 sticky top-0 z-30">
            <h1 className="text-xl font-black text-white tracking-widest uppercase whitespace-nowrap overflow-hidden text-ellipsis mr-8 opacity-90">{title}</h1>
            <div className="flex items-center gap-6">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-5 py-2.5 rounded-[1.25rem] text-slate-400 hover:text-white hover:bg-white/5 transition-all font-black text-[10px] uppercase tracking-[0.3em] border border-white/5"
                >
                    <LogOut className="h-4 w-4 text-blue-500" />
                    <span className="hidden md:inline">Terminate Session</span>
                </button>
                <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.2)] text-blue-500 font-extrabold text-xs">
                    CDC
                </div>
            </div>
        </header>
    )
}

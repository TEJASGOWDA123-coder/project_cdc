"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, FileText, Shield, FolderGit2, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export type UserRole = "student" | "admin" | "super-admin"

interface SidebarLink {
    href: string
    label: string
    icon: any
    spacer?: boolean
}

interface SidebarProps {
    role: UserRole
}

export function Sidebar({ role }: SidebarProps) {
    const pathname = usePathname()

    const links: Record<UserRole, SidebarLink[]> = {
        student: [
            { href: "/student", label: "Dashboard", icon: Home },
        ],
        admin: [
            { href: "/dashboard/admin", label: "Overview", icon: Home },
            { href: "/dashboard/admin/complaints", label: "All Complaints", icon: FolderGit2, spacer: true },
        ],
        "super-admin": [
            { href: "/dashboard/super-admin", label: "Overview", icon: Home },
            { href: "/dashboard/super-admin/complaints", label: "All Complaints", icon: FolderGit2, spacer: true },
        ],
    }

    const currentLinks = links[role] || []

    return (
        <div className="h-screen w-72 bg-[#050914] border-r border-white/5 p-8 flex flex-col fixed left-0 top-0 z-40 hidden md:flex shadow-[4px_0_64px_rgba(0,0,0,0.4)] relative overflow-hidden">
            {/* Sidebar Decorative Background */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="mb-16 flex items-center gap-5 px-2 relative z-10">
                <div className="h-14 w-14 rounded-[1.5rem] bg-blue-600 flex items-center justify-center text-white font-black shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse">
                    C
                </div>
                <div className="flex flex-col">
                    <span className="text-2xl font-black tracking-tighter text-white leading-none uppercase">CDC Portal</span>
                    <span className="text-[9px] font-extrabold text-blue-500 uppercase tracking-[0.5em] mt-2 opacity-80">Infrastructure</span>
                </div>
            </div>

            <nav className="flex-1 space-y-3 relative z-10">
                {currentLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href
                    return (
                        <div key={link.label} className={cn(link.spacer && "mt-12")}>
                            {link.spacer && (
                                <p className="px-6 mb-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.5em]">Executive Access</p>
                            )}
                            <Link href={link.href}>
                                <span
                                    className={cn(
                                        "flex items-center gap-5 px-6 py-4.5 rounded-[1.5rem] transition-all duration-500 font-black text-[11px] uppercase tracking-widest",
                                        isActive
                                            ? "bg-blue-600 text-white shadow-[0_16px_32px_-8px_rgba(59,130,246,0.4)] translate-x-1 border border-blue-400/20"
                                            : "text-slate-500 hover:bg-white/5 hover:text-white hover:translate-x-1 border border-transparent hover:border-white/5"
                                    )}
                                >
                                    <Icon className={cn("h-6 w-6 transition-transform duration-500", isActive ? "text-white scale-110" : "text-slate-600")} />
                                    {link.label}
                                </span>
                            </Link>
                        </div>
                    )
                })}
            </nav>

            <div className="mt-auto pt-8 border-t border-white/5 relative z-10">
                <Button variant="ghost" className="w-full h-16 justify-start gap-4 text-rose-500 hover:text-white hover:bg-rose-600/10 font-black px-6 rounded-2xl border border-transparent hover:border-rose-500/20 uppercase tracking-[0.2em] text-[10px] transition-all">
                    <LogOut className="h-5 w-5" />
                    Terminate Session
                </Button>
            </div>
        </div>
    )
}

"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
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
    const router = useRouter()

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' })
            router.push('/login')
        } catch (error) {
            console.error('Logout failed', error)
        }
    }

    const links: Record<UserRole, SidebarLink[]> = {
        student: [
            { href: "/student", label: "Dashboard", icon: Home },
        ],
        admin: [
            { href: "/dashboard/admin", label: "Overview", icon: Home },
            { href: "/dashboard/admin/complaints", label: "Complaints Reg.", icon: FolderGit2 },
            { href: "/dashboard/admin/users", label: "Access Control", icon: Shield, spacer: true },
        ],
        "super-admin": [
            { href: "/dashboard/super-admin", label: "Overview", icon: Home },
            { href: "/dashboard/super-admin/complaints", label: "All Complaints", icon: FolderGit2, spacer: true },
        ],
    }

    const currentLinks = links[role] || []

    return (
        <div className="h-screen w-72 bg-white border-r border-slate-200 p-8 flex flex-col fixed left-0 top-0 z-40 hidden md:flex shadow-xl shadow-slate-200/50">
            <div className="mb-12 flex items-center gap-4 px-2">
                <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/30">
                    C
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold tracking-tight text-slate-900 leading-none">CDC Portal</span>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1.5">Admin Console</span>
                </div>
            </div>

            <nav className="flex-1 space-y-2">
                {currentLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href
                    return (
                        <div key={link.label} className={cn(link.spacer && "mt-8")}>
                            {link.spacer && (
                                <p className="px-4 mb-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Management</p>
                            )}
                            <Link href={link.href}>
                                <span
                                    className={cn(
                                        "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm",
                                        isActive
                                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 translate-x-1"
                                            : "text-slate-500 hover:bg-slate-50 hover:text-blue-600 hover:translate-x-1"
                                    )}
                                >
                                    <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                                    {link.label}
                                </span>
                            </Link>
                        </div>
                    )
                })}
            </nav>

            <div className="mt-auto pt-8 border-t border-slate-100">
                <Button 
                    variant="ghost" 
                    onClick={handleLogout}
                    className="w-full h-14 justify-start gap-3 text-slate-400 hover:text-red-600 hover:bg-red-50 font-bold px-4 rounded-2xl transition-all"
                >
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </Button>
            </div>
        </div>
    )
}


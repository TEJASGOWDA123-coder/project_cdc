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
        <div className="h-screen w-64 bg-white border-r border-slate-200 p-6 flex flex-col fixed left-0 top-0 z-40 hidden md:flex">
            <div className="mb-10 flex items-center gap-3 px-2">
                <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm shadow-blue-200">
                    C
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">CDC Support</span>
            </div>

            <nav className="flex-1 space-y-1">
                {currentLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href
                    return (
                        <div key={link.label} className={cn(link.spacer && "mt-6")}>
                            <Link href={link.href}>
                                <span
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-semibold",
                                        isActive
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                                            : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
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

            <div className="mt-auto pt-6 border-t border-slate-100">
                <Button variant="ghost" className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50 font-bold px-4">
                    <LogOut className="h-5 w-5" />
                    Logout
                </Button>
            </div>
        </div>
    )
}


"use client"

import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

// This would typically come from an auth session
function getRoleFromPath(path: string): "student" | "admin" | "super-admin" {
    if (path.includes("/admin")) return "admin"
    if (path.includes("/super-admin")) return "super-admin"
    return "student"
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const role = getRoleFromPath(pathname)

    // Dynamic title based on role/path
    const getTitle = () => {
        const isComplaints = pathname.includes("/complaints")
        if (role === 'super-admin') {
            return isComplaints ? 'Global Complaints Registry' : 'Executive Oversight Overview'
        }
        if (role === 'admin') {
            return isComplaints ? 'All Student Complaints' : 'Administrative Pending Actions'
        }
        return 'Student Support Portal'
    }

    return (
        <div className="min-h-screen bg-[#050914] flex selection:bg-blue-500/30">
            <Sidebar role={role} />

            <main className="flex-1 md:ml-72 flex flex-col min-h-screen relative overflow-hidden">
                {/* Atmospheric Background Geometry */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full animate-pulse delay-1000" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/10 to-transparent" />
                </div>

                <div className="relative z-10 font-sans">
                    <Header title={getTitle()} />
                    <div className="p-8 md:p-12 max-w-[1600px] mx-auto w-full flex-1">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}

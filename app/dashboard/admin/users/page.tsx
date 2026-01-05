"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Plus, Trash, UserPlus, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface User {
    id: string
    username: string
    role: string
    created_at: string
}

export default function UserManagementPage() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [showAddModal, setShowAddModal] = useState(false)
    
    // Form State
    const [newUserValues, setNewUserValues] = useState({ username: "", password: "", role: "admin" })
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users')
            const data = await res.json()
            if (data.success) setUsers(data.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUserValues)
            })
            
            if (res.ok) {
                setShowAddModal(false)
                setNewUserValues({ username: "", password: "", role: "admin" })
                fetchUsers()
            } else {
                alert('Failed to create user')
            }
        } catch (error) {
            alert('Error creating user')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to remove this administrator?')) return 
        try {
            const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' })
            if (res.ok) fetchUsers()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Access Control</h1>
                    <p className="text-slate-500 font-medium">Manage administrative privileges and system access.</p>
                </div>
                <Button 
                    onClick={() => setShowAddModal(true)}
                    className="h-12 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 gap-2"
                >
                    <UserPlus className="h-5 w-5" /> Grant Access
                </Button>
            </div>

            {/* List */}
            <Card className="shadow-lg border-slate-200">
                <CardHeader className="bg-white border-b border-slate-100 py-6 px-8">
                    <CardTitle className="text-xl font-bold text-slate-900">Authorized Personnel</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] border-b border-slate-100">
                                <th className="px-8 py-5 text-left">Identity</th>
                                <th className="px-8 py-5 text-left">Clearance Level</th>
                                <th className="px-8 py-5 text-left">Grant Date</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-5 font-bold text-slate-900">{user.username}</td>
                                    <td className="px-8 py-5">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border",
                                            user.role === 'super-admin' 
                                                ? "bg-purple-50 text-purple-700 border-purple-100" 
                                                : "bg-blue-50 text-blue-700 border-blue-100"
                                        )}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-slate-500 font-medium text-xs font-mono">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDelete(user.id)}
                                            className="h-9 w-9 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl"
                                        >
                                            <Trash className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>

            {/* Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900">New Administrator</h3>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <form onSubmit={handleAddUser} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Username</label>
                                <input
                                    required
                                    value={newUserValues.username}
                                    onChange={(e) => setNewUserValues({ ...newUserValues, username: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl bg-slate-50 border-2 border-slate-100 text-slate-900 font-bold focus:border-blue-600/30 focus:bg-white focus:outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Initial Password</label>
                                <input
                                    type="password"
                                    required
                                    value={newUserValues.password}
                                    onChange={(e) => setNewUserValues({ ...newUserValues, password: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl bg-slate-50 border-2 border-slate-100 text-slate-900 font-bold focus:border-blue-600/30 focus:bg-white focus:outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Role Assignment</label>
                                <div className="grid grid-cols-2 gap-4">
                                    {['admin', 'super-admin'].map((role) => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => setNewUserValues({ ...newUserValues, role })}
                                            className={cn(
                                                "h-12 rounded-xl border-2 font-bold text-sm transition-all uppercase tracking-wide",
                                                newUserValues.role === role
                                                    ? "border-blue-600 bg-blue-50 text-blue-700"
                                                    : "border-slate-100 bg-white text-slate-400 hover:border-slate-200"
                                            )}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg shadow-blue-600/20"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Account"}
                            </Button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, AlertCircle, Activity, Eye, X, CheckCircle2, Search, Filter, MessageSquare, FileText, ExternalLink, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface Comment {
    id: string
    text: string
    author: string
    timestamp: string
}

interface BlockRequest {
    id: string
    name: string
    usn: string
    email: string
    phone: string
    reason: string
    status: string
    file_url?: string
    created_at: string
}

export default function SuperAdminDashboard() {
    const [requests, setRequests] = useState<BlockRequest[]>([])
    const [forwardedRequests, setForwardedRequests] = useState<BlockRequest[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedRequest, setSelectedRequest] = useState<BlockRequest | null>(null)
    const [showDetailsModal, setShowDetailsModal] = useState(false)
    const [showCommentModal, setShowCommentModal] = useState(false)
    const [comment, setComment] = useState("")
    const [activeComments, setActiveComments] = useState<Comment[]>([])

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        setLoading(true)
        try {
            const allRes = await fetch('/api/requests')
            const allData = await allRes.json()
            if (allData.success) {
                setRequests(allData.data)
                setForwardedRequests(allData.data.filter((r: BlockRequest) => r.status === 'Forwarded'))
            }
        } catch (error) {
            console.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchComments = async (requestId: string) => {
        try {
            const response = await fetch(`/api/requests/${requestId}/comments`)
            const data = await response.json()
            if (data.success) {
                setActiveComments(data.data)
            }
        } catch (error) {
            console.error('Error fetching comments:', error)
        }
    }

    const updateRequestStatus = async (id: string, newStatus: string) => {
        try {
            const response = await fetch(`/api/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, performedBy: 'Super Admin' })
            })

            if (response.ok) {
                fetchData()
                if (showDetailsModal) setShowDetailsModal(false)
            }
        } catch (error) {
            console.error('Error updating request status:', error)
        }
    }

    const handleViewDetails = async (request: BlockRequest) => {
        setSelectedRequest(request)
        await fetchComments(request.id)
        setShowDetailsModal(true)
    }

    const handleAddComment = (request: BlockRequest) => {
        setSelectedRequest(request)
        setComment("")
        setShowCommentModal(true)
    }

    const submitComment = async () => {
        if (!selectedRequest) return
        try {
            const response = await fetch(`/api/requests/${selectedRequest.id}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: comment, author: 'Super Admin' })
            })

            if (response.ok) {
                setComment("")
                setShowCommentModal(false)
                if (showDetailsModal) {
                    fetchComments(selectedRequest.id)
                }
            }
        } catch (error) {
            console.error('Error submitting comment:', error)
        }
    }

    const getStatusStyles = (status: string) => {
        switch (status) {
            case "Submitted": return "bg-blue-50 text-blue-700 border-blue-100"
            case "Under Review": return "bg-amber-50 text-amber-700 border-amber-100"
            case "Resolved": return "bg-emerald-50 text-emerald-700 border-emerald-100"
            case "Forwarded": return "bg-indigo-50 text-indigo-700 border-indigo-100"
            case "Rejected": return "bg-rose-50 text-rose-700 border-rose-100"
            default: return "bg-slate-50 text-slate-700 border-slate-100"
        }
    }

    const filteredRequests = requests
        .filter(req =>
            req.usn.toLowerCase().includes(searchTerm.toLowerCase()) ||
            req.name.toLowerCase().includes(searchTerm.toLowerCase())
        )

    const stats = [
        { label: "Total Volume", value: requests.length, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Unresolved", value: requests.filter(r => r.status !== 'Resolved').length, icon: AlertCircle, color: "text-rose-500", bg: "bg-rose-500/10" },
        { label: "Success Rate", value: requests.length > 0 ? Math.round((requests.filter(r => r.status === 'Resolved').length / requests.length) * 100) + "%" : "0%", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10", type: "text" },
        { label: "Escalated", value: requests.filter(r => r.status === 'Forwarded').length, icon: Activity, color: "text-amber-500", bg: "bg-amber-500/10" },
    ]

    return (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32 relative">
            {/* Atmospheric Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none -mt-40">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full animate-pulse delay-1000" />
            </div>

            {/* Executive Review Modal */}
            {showDetailsModal && selectedRequest && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-3xl flex items-center justify-center z-[100] p-6 font-sans">
                    <div className="bg-[#050914] rounded-[3.5rem] shadow-[0_64px_256px_-32px_rgba(0,0,0,0.8)] max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-white/10 animate-in zoom-in-95 duration-500 relative">
                        {/* Modal Background Detail */}
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                        <div className="bg-white/[0.02] p-12 flex items-center justify-between text-white border-b border-white/5 relative z-10">
                            <div className="relative z-10">
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4 border border-blue-500/20">
                                    System Override Protocol
                                </span>
                                <h2 className="text-4xl font-black tracking-tighter leading-none uppercase">Registry Detail</h2>
                                <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest text-[10px]">Registry ID: {selectedRequest.usn}</p>
                            </div>
                            <button onClick={() => setShowDetailsModal(false)} className="relative z-10 h-16 w-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-blue-600 transition-all hover:rotate-90 shadow-2xl">
                                <X className="h-8 w-8" />
                            </button>
                        </div>

                        <div className="p-12 space-y-12 overflow-y-auto bg-transparent flex-1 scrollbar-hide relative z-10">
                            <div className="grid grid-cols-2 gap-12">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block">Identity Principal</label>
                                    <p className="text-white font-black text-3xl tracking-tighter uppercase">{selectedRequest.name}</p>
                                </div>
                                <div className="space-y-2 text-right">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block">Operational Status</label>
                                    <div>
                                        <span className={cn("px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border shadow-2xl inline-block", getStatusStyles(selectedRequest.status))}>
                                            {selectedRequest.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-12 bg-white/[0.03] rounded-[3rem] border border-white/5 space-y-4 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl" />
                                <label className="text-[10px] font-black text-blue-500/60 uppercase tracking-[0.4em] block relative z-10">Official Petition Narrative</label>
                                <p className="text-slate-300 font-bold leading-relaxed text-2xl tracking-tight italic opacity-90 relative z-10">"{selectedRequest.reason}"</p>
                            </div>

                            {/* Evidence Registry */}
                            <div className="space-y-8">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block">Electronic Evidence Hub</label>
                                {selectedRequest.file_url ? (
                                    <div className="flex items-center justify-between p-10 bg-slate-950 rounded-[3rem] border border-white/5 group shadow-2xl relative overflow-hidden">
                                        <div className="absolute right-0 top-0 h-full w-48 bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
                                        <div className="flex items-center gap-8 relative z-10">
                                            <div className="h-20 w-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-[0_0_40px_rgba(37,99,235,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                                <FileText className="h-10 w-10" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-white uppercase tracking-widest leading-none mb-2">Exhibit Authenticated</p>
                                                <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.3em]">Protocol Verified Ready</p>
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => window.open(selectedRequest.file_url, '_blank')}
                                            className="h-16 bg-white hover:bg-blue-600 hover:text-white text-slate-900 font-black uppercase tracking-widest text-xs gap-4 px-12 rounded-2xl shadow-2xl transition-all active:scale-95 z-10"
                                        >
                                            <ExternalLink className="h-6 w-6" /> Execute
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="p-16 border-2 border-dashed border-white/5 rounded-[3.5rem] flex flex-col items-center justify-center bg-white/[0.01]">
                                        <div className="h-20 w-20 bg-white/5 rounded-3xl flex items-center justify-center text-slate-700 mb-8 border border-white/5 shadow-inner">
                                            <FileText className="h-10 w-10" />
                                        </div>
                                        <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.6em] text-center">No Verification Artifacts Detected</p>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-12 pb-8">
                                <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                    <label className="text-[11px] font-black text-white uppercase tracking-[0.5em]">Audit Trail Buffer</label>
                                    <Button variant="ghost" className="h-14 text-blue-500 font-black uppercase tracking-widest text-[11px] hover:bg-blue-600 hover:text-white px-10 rounded-2xl border border-white/5 shadow-2xl transition-all" onClick={() => setShowCommentModal(true)}>
                                        <MessageSquare className="h-6 w-6 mr-4" /> Issue Decree
                                    </Button>
                                </div>
                                <div className="space-y-10">
                                    {activeComments.length === 0 ? (
                                        <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-[3rem] bg-white/[0.01]">
                                            <p className="text-[10px] text-slate-700 font-black tracking-[0.6em] uppercase leading-relaxed text-center mx-auto max-w-xs opacity-60">Sequential buffer null state</p>
                                        </div>
                                    ) : (
                                        activeComments.map((c) => (
                                            <div key={c.id} className="flex gap-10 group">
                                                <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center text-blue-500 font-black text-xl shadow-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                                    {c.author.charAt(0)}
                                                </div>
                                                <div className="flex-1 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl hover:bg-white/[0.05] transition-all duration-300 relative overflow-hidden group/memo">
                                                    {c.author === 'Super Admin' && (
                                                        <div className="absolute left-0 top-0 h-full w-1.5 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.8)]" />
                                                    )}
                                                    <div className="flex items-center justify-between mb-4">
                                                        <span className="text-xs font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                                            {c.author}
                                                            {c.author === 'Super Admin' && <Shield className="h-4 w-4 text-blue-500 animate-pulse" />}
                                                        </span>
                                                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">{new Date(c.timestamp).toLocaleDateString()}</span>
                                                    </div>
                                                    <p className="text-[16px] text-slate-400 font-bold leading-relaxed">{c.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-12 bg-white/[0.02] border-t border-white/5 flex gap-8 relative z-10">
                            {selectedRequest.status !== 'Resolved' && (
                                <Button onClick={() => updateRequestStatus(selectedRequest.id, 'Resolved')} className="flex-1 h-20 bg-emerald-600 hover:bg-black text-white shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] font-black uppercase tracking-[0.3em] text-[11px] rounded-[1.8rem] border border-emerald-500/50 hover:border-white/20 transition-all">
                                    Execute Authorization
                                </Button>
                            )}
                            {selectedRequest.status !== 'Rejected' && (
                                <Button onClick={() => updateRequestStatus(selectedRequest.id, 'Rejected')} variant="secondary" className="flex-1 h-20 bg-white/5 border border-rose-500/30 text-rose-500 hover:bg-rose-600 hover:text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-[1.8rem] transition-all">
                                    Void Protocol
                                </Button>
                            )}
                            <Button onClick={() => setShowDetailsModal(false)} variant="ghost" className="h-20 border-0 text-slate-500 font-black uppercase tracking-widest text-[11px] px-12 hover:text-white transition-colors">
                                Close Registry
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Decree Modal */}
            {showCommentModal && selectedRequest && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-3xl flex items-center justify-center z-[110] p-6 font-sans uppercase">
                    <div className="bg-[#050914] rounded-[4rem] shadow-[0_64px_256px_-32px_rgba(0,0,0,1)] max-w-lg w-full p-16 border border-white/10 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h3 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">Issue Decree</h3>
                                <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em] mt-3">Executive Directive Protcol</p>
                            </div>
                            <button onClick={() => setShowCommentModal(false)} className="h-14 w-14 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-blue-600 text-slate-400 hover:text-white transition-all">
                                <X className="h-8 w-8" />
                            </button>
                        </div>

                        <div className="space-y-12">
                            <textarea
                                autoFocus
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Enter executive directive..."
                                className="w-full border border-white/10 rounded-[2.5rem] p-10 focus:border-blue-500/30 focus:outline-none focus:ring-8 focus:ring-blue-500/5 resize-none h-64 text-white font-black text-xl transition-all bg-white/5 placeholder:text-slate-700 tracking-tight"
                            />

                            <div className="flex gap-8">
                                <Button onClick={submitComment} className="flex-1 h-20 bg-blue-600 hover:bg-black border border-blue-500/50 hover:border-white/20 shadow-2xl font-black uppercase tracking-[0.4em] text-[11px] rounded-[1.8rem]" disabled={!comment.trim()}>
                                    Commit Decree
                                </Button>
                                <button onClick={() => setShowCommentModal(false)} className="px-12 text-slate-500 font-black uppercase tracking-widest text-[10px] hover:text-white transition-colors">
                                    Abort
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Executive Stats View */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
                {stats.map((stat, i) => (
                    <Card key={i} className="border border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.4)] hover:shadow-blue-500/10 transition-all duration-1000 group overflow-hidden rounded-[3rem] bg-white/[0.03] backdrop-blur-3xl relative">
                        <div className={cn("absolute bottom-0 left-0 h-2 transition-all duration-1000 w-0 group-hover:w-full", stat.color.replace('text-', 'bg-'))} />
                        <CardContent className="p-12">
                            <div className="flex items-center justify-between mb-10">
                                <div className={cn("h-20 w-20 rounded-[1.8rem] flex items-center justify-center transition-all duration-1000 border border-white/5 group-hover:scale-110", stat.bg.replace('/10', '/30'))}>
                                    <stat.icon className={cn("h-10 w-10 transition-transform duration-700", stat.color)} />
                                </div>
                                <div className="text-right">
                                    <span className="text-5xl font-black text-white tracking-tighter leading-none">{stat.value}</span>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-3 opacity-60 group-hover:opacity-100 transition-opacity whitespace-nowrap">{stat.label}</p>
                                </div>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                {typeof stat.value === 'number' && (
                                    <div
                                        className={cn("h-full transition-all duration-[2000ms] delay-500", stat.color.replace('text-', 'bg-'))}
                                        style={{ width: `${(stat.value / (requests.length || 1)) * 100}%` }}
                                    />
                                )}
                                {typeof stat.value === 'string' && (
                                    <div className="h-full bg-blue-600 animate-pulse w-full" />
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Registry Hub */}
            <Card className="shadow-[0_64px_256px_-32px_rgba(0,0,0,0.6)] border border-white/10 rounded-[4rem] overflow-hidden bg-white/[0.02] backdrop-blur-3xl relative z-10">
                <CardHeader className="bg-transparent border-b border-white/5 py-20 px-20">
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-16">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.6em]">Registry Infrastructure Protcol 4.1</span>
                            </div>
                            <CardTitle className="text-6xl font-black text-white tracking-tighter leading-[0.9] uppercase">Registry <br /><span className="text-blue-600">Oversight</span></CardTitle>
                            <CardDescription className="text-slate-400 font-bold mt-6 text-2xl leading-relaxed tracking-tight">Real-time sovereignty monitoring over institutional petition logic.</CardDescription>
                        </div>
                        <div className="flex flex-wrap items-center gap-8">
                            <div className="relative group/search">
                                <Search className="absolute left-10 top-1/2 -translate-y-1/2 h-8 w-8 text-slate-600 group-focus-within/search:text-blue-500 transition-all duration-500" />
                                <input
                                    type="text"
                                    placeholder="Global Sequence ID..."
                                    className="pl-24 pr-12 py-8 h-24 w-[480px] text-xl border border-white/5 rounded-[2.5rem] focus:border-blue-500/20 focus:bg-white/[0.05] bg-white/[0.02] focus:outline-none transition-all font-black text-white placeholder:text-slate-800 tracking-tight shadow-2xl"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Button variant="outline" className="h-24 w-24 border border-white/10 rounded-[2rem] bg-white/5 hover:bg-blue-600 hover:border-transparent text-slate-500 hover:text-white transition-all shadow-2xl group/filter">
                                <Filter className="h-10 w-10 group-hover:rotate-12 transition-transform" />
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="text-center py-52 flex flex-col items-center">
                            <div className="h-24 w-24 border-[8px] border-blue-600 border-t-transparent rounded-full animate-spin mb-12 shadow-[0_0_60px_rgba(37,99,235,0.2)]" />
                            <p className="text-slate-700 font-black uppercase text-xs tracking-[1em] animate-pulse">Consolidating sovereign registry...</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-xl mb-12">
                                <thead>
                                    <tr className="bg-white/[0.01] text-slate-600 font-black text-xs uppercase tracking-[0.5em] border-b border-white/5">
                                        <th className="px-20 py-12 text-left">Sequence</th>
                                        <th className="px-20 py-12 text-left">Entity identity</th>
                                        <th className="px-20 py-12 text-left">Protocol state</th>
                                        <th className="px-20 py-12 text-left">Registration</th>
                                        <th className="px-20 py-12 text-right">Logic</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {filteredRequests.map((req) => (
                                        <tr key={req.id} className="hover:bg-blue-600/[0.03] transition-all duration-700 group cursor-default">
                                            <td className="px-20 py-14">
                                                <div className="font-black text-white uppercase tracking-tighter text-3xl group-hover:text-blue-500 transition-all duration-500 group-hover:translate-x-2">{req.usn}</div>
                                            </td>
                                            <td className="px-20 py-14">
                                                <div className="font-black text-white leading-none text-2xl uppercase tracking-tighter">{req.name}</div>
                                                <div className="text-xs text-slate-500 font-black uppercase tracking-[0.2em] mt-4 opacity-40 group-hover:opacity-100 transition-opacity">{req.email}</div>
                                            </td>
                                            <td className="px-20 py-14">
                                                <span className={cn("px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] border shadow-2xl transition-all duration-700 group-hover:ring-8 group-hover:ring-current/5", getStatusStyles(req.status))}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-20 py-14">
                                                <div className="text-slate-600 font-black text-sm uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity">{new Date(req.created_at).toLocaleDateString()}</div>
                                            </td>
                                            <td className="px-20 py-14 text-right">
                                                <div className="flex items-center justify-end gap-10">
                                                    <button
                                                        className="h-20 w-20 text-slate-700 hover:text-white bg-white/5 hover:bg-blue-600 border border-white/5 hover:border-transparent transition-all duration-500 rounded-3xl shadow-3xl hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] group/btn relative overflow-hidden"
                                                        onClick={() => handleViewDetails(req)}
                                                    >
                                                        <Eye className="h-10 w-10 mx-auto relative z-10" />
                                                    </button>
                                                    <button
                                                        className="h-20 w-20 text-slate-700 hover:text-white bg-white/5 hover:bg-blue-600 border border-white/5 hover:border-transparent transition-all duration-500 rounded-3xl shadow-3xl hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] group/btn relative overflow-hidden"
                                                        onClick={() => handleAddComment(req)}
                                                    >
                                                        <MessageSquare className="h-10 w-10 mx-auto relative z-10" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredRequests.length === 0 && (
                                <div className="text-center py-60 flex flex-col items-center">
                                    <div className="h-48 w-48 bg-white/5 rounded-[5rem] flex items-center justify-center mb-12 shadow-inner border border-white/5 animate-pulse">
                                        <Search className="h-24 w-24 text-slate-800" />
                                    </div>
                                    <h3 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">Registry Null Result</h3>
                                    <p className="text-slate-700 font-black mt-8 text-xs uppercase tracking-[0.8em]">No matching identity sectors found in global buffer</p>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

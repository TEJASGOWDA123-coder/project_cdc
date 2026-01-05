"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, Eye, X, CheckCircle2, Search, Filter, MessageSquare, FileText, ExternalLink, Users } from "lucide-react"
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
        .filter(req => req.status === 'Forwarded')
        .filter(req =>
            req.usn.toLowerCase().includes(searchTerm.toLowerCase()) ||
            req.name.toLowerCase().includes(searchTerm.toLowerCase())
        )

    const stats = [
        { label: "Critical Escalations", value: forwardedRequests.length, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
        { label: "Total Managed USNs", value: requests.length, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Closed Lifecycle", value: requests.filter(r => r.status === 'Resolved').length, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "System Health", value: "SECURED", icon: Shield, color: "text-indigo-600", bg: "bg-indigo-50", type: "text" },
    ]

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* View Details Modal */}
            {showDetailsModal && selectedRequest && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                        <div className="bg-slate-50 border-b border-slate-200 p-8 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Executive Review</h3>
                                <p className="text-slate-500 font-medium text-sm mt-1">Oversight for USN: <span className="text-blue-600 font-bold">{selectedRequest.usn}</span></p>
                            </div>
                            <button onClick={() => setShowDetailsModal(false)} className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors shadow-sm">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="p-8 space-y-8 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-1">Identity Holder</label>
                                    <p className="text-slate-900 font-bold text-xl leading-tight">{selectedRequest.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-1">Workflow State</label>
                                    <div>
                                        <span className={cn("px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border", getStatusStyles(selectedRequest.status))}>
                                            {selectedRequest.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-1">Validated Email</label>
                                    <p className="text-slate-600 font-bold text-sm tracking-tight">{selectedRequest.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-1">Contact Protocol</label>
                                    <p className="text-slate-600 font-bold text-sm tracking-tight">{selectedRequest.phone}</p>
                                </div>
                            </div>

                            <div className="p-6 bg-blue-50/30 rounded-2xl border border-blue-100/50">
                                <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3 block">Official Statement of Reason</label>
                                <p className="text-slate-700 font-semibold leading-relaxed">"{selectedRequest.reason}"</p>
                            </div>

                            {/* Supporting Document Section */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Electronic Evidence Registry</label>
                                {selectedRequest.file_url ? (
                                    <div className="flex items-center justify-between p-5 bg-slate-900 rounded-2xl border border-slate-800 group shadow-lg shadow-slate-200">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20 group-hover:rotate-6 transition-transform">
                                                <FileText className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">Attachment Authenticated</p>
                                                <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-0.5">CDC Cloud Storage Protocol</p>
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => window.open(selectedRequest.file_url, '_blank')}
                                            className="h-11 bg-white hover:bg-slate-50 text-slate-900 border-0 font-black uppercase tracking-widest text-[10px] gap-2 px-6 rounded-xl shadow-xl hover:scale-105 transition-all"
                                        >
                                            <ExternalLink className="h-4 w-4" /> Open Registry
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="p-6 border-2 border-dashed border-slate-100 rounded-3xl flex flex-col items-center justify-center bg-slate-50/30">
                                        <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-slate-200 mb-3 border border-slate-50 shadow-sm">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">No Document Trace Found</p>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Audit Trail Registry</label>
                                    <Button variant="ghost" size="sm" className="h-8 text-blue-600 font-black uppercase tracking-widest text-[10px] hover:bg-blue-50" onClick={() => setShowCommentModal(true)}>
                                        <MessageSquare className="h-4 w-4 mr-2" /> Add Response
                                    </Button>
                                </div>
                                <div className="space-y-4">
                                    {activeComments.length === 0 ? (
                                        <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/20">
                                            <p className="text-sm text-slate-400 font-black tracking-widest uppercase">No Logged Transitions</p>
                                        </div>
                                    ) : (
                                        activeComments.map((c) => (
                                            <div key={c.id} className="flex gap-4 group">
                                                <div className="h-10 w-10 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center text-white font-black text-xs shadow-md shadow-slate-200 group-hover:bg-blue-600 transition-colors">
                                                    {c.author.charAt(0)}
                                                </div>
                                                <div className="flex-1 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:border-slate-200 transition-all">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-xs font-black text-slate-900 uppercase tracking-tighter">{c.author}</span>
                                                        <span className="text-[10px] text-slate-400 font-black uppercase">{new Date(c.timestamp).toLocaleDateString()}</span>
                                                    </div>
                                                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{c.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-slate-50 border-t border-slate-200 flex gap-4">
                            {selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Rejected' && (
                                <>
                                    <Button
                                        onClick={() => updateRequestStatus(selectedRequest.id, 'Resolved')}
                                        className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 font-black uppercase tracking-widest text-xs"
                                    >
                                        Authorize Resolution
                                    </Button>
                                    <Button
                                        onClick={() => updateRequestStatus(selectedRequest.id, 'Rejected')}
                                        className="flex-1 h-12 bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-200 font-black uppercase tracking-widest text-xs"
                                    >
                                        Deny Request
                                    </Button>
                                </>
                            )}
                            <Button
                                onClick={() => setShowDetailsModal(false)}
                                variant="outline"
                                className="h-12 border-slate-200 px-8 font-black uppercase tracking-widest text-xs text-slate-400"
                            >
                                Close Portal
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Comment Modal */}
            {showCommentModal && selectedRequest && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4 font-sans">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-slate-200 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Executive Response</h3>
                            <button onClick={() => setShowCommentModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex items-center gap-4 shadow-xl">
                                <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-lg shadow-blue-600/30">
                                    {selectedRequest.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-black text-white">{selectedRequest.name}</p>
                                    <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-0.5">{selectedRequest.usn}</p>
                                </div>
                            </div>

                            <textarea
                                autoFocus
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Type executive instructions here..."
                                className="w-full border-2 border-slate-100 rounded-2xl p-5 focus:border-blue-600/30 focus:outline-none focus:ring-4 focus:ring-blue-600/5 resize-none h-44 text-slate-700 font-bold transition-all bg-slate-50/50 focus:bg-white"
                            />

                            <div className="flex gap-4">
                                <Button onClick={submitComment} className="flex-1 h-12 bg-slate-900 hover:bg-blue-600 shadow-xl shadow-slate-200 font-black uppercase tracking-widest text-xs" disabled={!comment.trim()}>
                                    Log Instructions
                                </Button>
                                <Button onClick={() => setShowCommentModal(false)} variant="ghost" className="h-12 px-6 text-slate-400 font-black uppercase tracking-widest text-[10px]">
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Global Metrics View */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="hover:border-blue-200 transition-all group overflow-hidden border-2 border-slate-50 shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center shadow-inner transition-colors group-hover:bg-blue-600 group-hover:text-white", stat.bg)}>
                                    <stat.icon className={cn("h-6 w-6 transition-colors group-hover:text-white", stat.color)} />
                                </div>
                                <span className={cn("font-black tracking-tighter", stat.type === "text" ? "text-xl text-blue-600" : "text-3xl text-slate-900")}>
                                    {stat.value}
                                </span>
                            </div>
                            <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</h4>
                        </CardContent>
                        <div className="h-1.5 w-full bg-slate-50">
                            {stat.type !== 'text' && (
                                <div className={cn("h-full transition-all duration-1000", stat.color.replace('text-', 'bg-'))} style={{ width: `${(typeof stat.value === 'number' ? (stat.value / (requests.length || 1)) * 100 : 100)}%` }} />
                            )}
                            {stat.type === 'text' && (
                                <div className="h-full bg-indigo-600 w-full" />
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Master Record Registry */}
            <Card className="shadow-xl border-2 border-slate-50 overflow-hidden bg-white rounded-3xl">
                <CardHeader className="bg-white border-b border-slate-100 py-10 px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <CardTitle className="text-2xl font-black text-slate-900 tracking-tighter flex items-center gap-4 leading-none">
                            <Shield className="h-7 w-7 text-blue-600" /> Global Records
                        </CardTitle>
                        <CardDescription className="text-slate-400 font-bold mt-2 uppercase text-[10px] tracking-[0.3em] leading-none">Administrative Oversight Registry</CardDescription>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Universal USN Search..."
                                className="pl-12 pr-6 py-3 h-12 w-80 text-sm border-2 border-slate-100 rounded-2xl focus:border-blue-600/20 focus:bg-white bg-slate-50/50 focus:outline-none transition-all font-bold text-slate-700"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="icon" className="h-12 w-12 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 text-slate-400">
                            <Filter className="h-5 w-5" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="text-center py-32 flex flex-col items-center">
                            <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-8 shadow-sm" />
                            <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">Synchronizing Master Registry...</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] border-b border-slate-100">
                                        <th className="px-10 py-6 text-left font-black">Identity</th>
                                        <th className="px-10 py-6 text-left font-black">Profile Status</th>
                                        <th className="px-10 py-6 text-left font-black">Workflow Life</th>
                                        <th className="px-10 py-6 text-left font-black">Registry Date</th>
                                        <th className="px-10 py-6 text-right font-black">Command</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredRequests.map((req) => (
                                        <tr key={req.id} className="hover:bg-blue-50/30 transition-all duration-300 group">
                                            <td className="px-10 py-6">
                                                <div className="font-black text-blue-700 uppercase tracking-tighter text-base group-hover:scale-105 transition-transform origin-left">{req.usn}</div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <div className="font-black text-slate-900 leading-tight">{req.name}</div>
                                                <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{req.email}</div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border", getStatusStyles(req.status))}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-6">
                                                <div className="text-slate-400 font-black text-[11px] font-mono">{new Date(req.created_at).toLocaleDateString()}</div>
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-white shadow-sm border border-transparent hover:border-blue-100 transition-all rounded-xl"
                                                        onClick={() => handleViewDetails(req)}
                                                    >
                                                        <Eye className="h-5 w-5" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-white shadow-sm border border-transparent hover:border-blue-100 transition-all rounded-xl"
                                                        onClick={() => handleAddComment(req)}
                                                    >
                                                        <MessageSquare className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredRequests.length === 0 && (
                                <div className="text-center py-32 bg-slate-50/10">
                                    <div className="h-16 w-16 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
                                        <Search className="h-8 w-8 text-slate-200" />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Record Not Located</h3>
                                    <p className="text-slate-400 font-bold mt-2">No matching identity exists in the global registry.</p>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

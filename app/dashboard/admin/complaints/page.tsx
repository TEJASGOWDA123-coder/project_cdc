"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Filter, Eye, MessageSquare, X, FileText, ExternalLink, Trash, FileDown, CheckSquare, Square } from "lucide-react"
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

export default function AdminComplaintsPage() {
    const [requests, setRequests] = useState<BlockRequest[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedRequest, setSelectedRequest] = useState<BlockRequest | null>(null)
    const [showDetailsModal, setShowDetailsModal] = useState(false)
    const [showCommentModal, setShowCommentModal] = useState(false)
    const [comment, setComment] = useState("")
    const [activeComments, setActiveComments] = useState<Comment[]>([])
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        fetchRequests()
    }, [])

    const fetchRequests = async () => {
        try {
            const response = await fetch('/api/requests')
            const data = await response.json()
            if (data.success) {
                setRequests(data.data)
            }
        } catch (error) {
            console.error('Error fetching requests:', error)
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

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const response = await fetch(`/api/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, performedBy: 'Admin' })
            })

            if (response.ok) {
                fetchRequests()
                if (showDetailsModal && selectedRequest?.id === id) {
                    setSelectedRequest({ ...selectedRequest, status: newStatus })
                }
            }
        } catch (error) {
            console.error('Error updating status:', error)
        }
    }

    const handleViewDetails = async (request: BlockRequest) => {
        setSelectedRequest(request)
        await fetchComments(request.id)
        setShowDetailsModal(true)
    }

    const submitComment = async () => {
        if (!selectedRequest) return
        try {
            const response = await fetch(`/api/requests/${selectedRequest.id}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: comment, author: 'Admin' })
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

    const deleteRequest = async (id: string) => {
        if (!confirm('Are you sure you want to delete this specific request? This action cannot be undone.')) return

        setIsDeleting(true)
        try {
            const response = await fetch(`/api/requests/${id}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                setRequests(prev => prev.filter(req => req.id !== id))
                setSelectedIds(prev => prev.filter(selectedId => selectedId !== id))
                if (selectedRequest?.id === id) {
                    setShowDetailsModal(false)
                    setSelectedRequest(null)
                }
            } else {
                alert('Failed to delete request')
            }
        } catch (error) {
            console.error('Error deleting request:', error)
            alert('Error deleting request')
        } finally {
            setIsDeleting(false)
        }
    }

    const bulkDelete = async () => {
        if (!confirm(`Are you sure you want to delete ${selectedIds.length} requests? This action cannot be undone.`)) return

        setIsDeleting(true)
        try {
            const response = await fetch('/api/requests/bulk-delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ids: selectedIds })
            })

            const data = await response.json()

            if (response.ok) {
                setRequests(prev => prev.filter(req => !selectedIds.includes(req.id)))
                setSelectedIds([])
            } else {
                alert(data.error || 'Failed to delete requests')
            }
        } catch (error) {
            console.error('Error deleting requests:', error)
            alert('Error deleting requests')
        } finally {
            setIsDeleting(false)
        }
    }

    const toggleSelection = (id: string) => {
        setSelectedIds(prev => 
            prev.includes(id) 
                ? prev.filter(i => i !== id) 
                : [...prev, id]
        )
    }

    const toggleAll = () => {
        if (selectedIds.length === filteredRequests.length) {
            setSelectedIds([])
        } else {
            setSelectedIds(filteredRequests.map(req => req.id))
        }
    }

    const exportCSV = () => {
        // Define headers
        const headers = ["ID", "Name", "USN", "Email", "Phone", "Reason", "Status", "File URL", "Submitted At"]
        
        // Map data to rows
        const rows = requests.map(req => [
            req.id,
            req.name,
            req.usn,
            req.email,
            req.phone,
            `"${req.reason.replace(/"/g, '""')}"`, // Escape quotes in reason
            req.status,
            req.file_url ? `${window.location.origin}${req.file_url}` : "N/A",
            new Date(req.created_at).toLocaleString()
        ])

        // Combine headers and rows
        const csvContent = [
            headers.join(","), 
            ...rows.map(row => row.join(","))
        ].join("\n")

        // Create blob and download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.setAttribute("href", url)
        link.setAttribute("download", `complaints_export_${new Date().toISOString().split('T')[0]}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    const getStatusStyles = (status: string) => {
        switch (status) {
            case "Submitted": return "bg-blue-50 text-blue-700 border-blue-100"
            case "Under Review": return "bg-amber-50 text-amber-700 border-amber-100"
            case "Resolved": return "bg-emerald-50 text-emerald-700 border-emerald-100"
            case "Forwarded": return "bg-indigo-50 text-indigo-700 border-indigo-100"
            default: return "bg-slate-50 text-slate-700 border-slate-100"
        }
    }

    const filteredRequests = requests.filter(req =>
        req.usn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* View Details Modal */}
            {showDetailsModal && selectedRequest && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                        <div className="bg-slate-50 border-b border-slate-200 p-8 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Request Details</h3>
                                <p className="text-slate-500 font-medium text-sm mt-1">Reviewing USN: <span className="text-blue-600 font-bold">{selectedRequest.usn}</span></p>
                            </div>
                            <button onClick={() => setShowDetailsModal(false)} className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors shadow-sm">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="p-8 space-y-8 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none block mb-1">Student Name</label>
                                    <p className="text-slate-900 font-bold text-lg leading-tight">{selectedRequest.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none block mb-1">Status</label>
                                    <div>
                                        <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", getStatusStyles(selectedRequest.status))}>
                                            {selectedRequest.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none block mb-1">Email Address</label>
                                    <p className="text-slate-600 font-semibold text-sm">{selectedRequest.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none block mb-1">Submission Date</label>
                                    <p className="text-slate-600 font-semibold text-sm">{new Date(selectedRequest.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">Reason for Request</label>
                                <p className="text-slate-700 font-medium leading-relaxed italic">"{selectedRequest.reason}"</p>
                            </div>

                            {/* Supporting Document Section */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Supporting Evidence</label>
                                {selectedRequest.file_url ? (
                                    <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100 group">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100 group-hover:scale-110 transition-transform">
                                                <FileText className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">Attachment Filed</p>
                                                <p className="text-[10px] text-blue-600 font-black uppercase tracking-wider">Document Protocol Active</p>
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => window.open(selectedRequest.file_url, '_blank')}
                                            variant="outline"
                                            className="h-10 border-blue-200 text-blue-600 font-bold hover:bg-white gap-2"
                                        >
                                            <ExternalLink className="h-4 w-4" /> View Document
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="p-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex items-center justify-center">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No Electronic Evidence Provided</p>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comment Thread</label>
                                    <Button variant="ghost" size="sm" className="h-8 text-blue-600 font-bold hover:bg-blue-50" onClick={() => setShowCommentModal(true)}>
                                        <MessageSquare className="h-4 w-4 mr-2" /> Add Response
                                    </Button>
                                </div>
                                <div className="space-y-4">
                                    {activeComments.length === 0 ? (
                                        <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-2xl">
                                            <p className="text-sm text-slate-400 font-bold italic font-sans tracking-tight">No internal transitions logged.</p>
                                        </div>
                                    ) : (
                                        activeComments.map((c) => (
                                            <div key={c.id} className="flex gap-4">
                                                <div className="h-10 w-10 rounded-xl bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 font-extrabold text-xs">
                                                    {c.author.charAt(0)}
                                                </div>
                                                <div className="flex-1 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-sm font-bold text-slate-900">{c.author}</span>
                                                        <span className="text-[10px] text-slate-400 font-bold">{new Date(c.timestamp).toLocaleString()}</span>
                                                    </div>
                                                    <p className="text-sm text-slate-600 font-medium">{c.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-slate-50 border-t border-slate-200 flex gap-4">
                            {selectedRequest.status === 'Submitted' && (
                                <Button onClick={() => updateStatus(selectedRequest.id, 'Under Review')} className="flex-1 h-12">
                                    Begin Review
                                </Button>
                            )}
                            {selectedRequest.status !== 'Forwarded' && selectedRequest.status !== 'Resolved' && (
                                <Button onClick={() => updateStatus(selectedRequest.id, 'Forwarded')} variant="secondary" className="flex-1 h-12 border border-blue-200">
                                    Escalate to Super Admin
                                </Button>
                            )}
                            <Button onClick={() => setShowDetailsModal(false)} variant="outline" className="h-12 border-slate-200">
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
                            <h3 className="text-xl font-bold text-slate-900">Add Internal Comment</h3>
                            <button onClick={() => setShowCommentModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4">
                                <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                    {selectedRequest.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{selectedRequest.name}</p>
                                    <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{selectedRequest.usn}</p>
                                </div>
                            </div>

                            <textarea
                                autoFocus
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Type your observation here..."
                                className="w-full border-2 border-slate-100 rounded-2xl p-5 focus:border-blue-600/30 focus:outline-none focus:ring-4 focus:ring-blue-600/5 resize-none h-44 text-slate-700 font-medium transition-all bg-slate-50/50 focus:bg-white"
                            />

                            <div className="flex gap-4">
                                <Button onClick={submitComment} className="flex-1 h-12 shadow-lg shadow-blue-600/20" disabled={!comment.trim()}>
                                    Post Comment
                                </Button>
                                <Button onClick={() => setShowCommentModal(false)} variant="ghost" className="h-12 px-6 text-slate-400 font-bold">
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Content Area */}
            <Card className="shadow-lg border-slate-200 overflow-hidden min-h-[70vh]">
                <CardHeader className="bg-white border-b border-slate-100 py-8 px-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <CardTitle className="text-2xl font-black text-slate-900">Registry: All Complaints</CardTitle>
                            <CardDescription className="text-slate-500 font-medium mt-1">Full database of all student petitions and block requests.</CardDescription>
                        </div>
                        <div className="flex items-center gap-4">
                            {selectedIds.length > 0 && (
                                <Button 
                                    onClick={bulkDelete}
                                    variant="destructive"
                                    className="h-12 border-2 border-red-100 rounded-2xl shadow-sm text-white font-bold gap-2 animate-in zoom-in-50 duration-200"
                                >
                                    <Trash className="h-4 w-4" />
                                    Delete {selectedIds.length} Selected
                                </Button>
                            )}
                            
                            <Button
                                onClick={exportCSV} 
                                variant="outline"
                                className="h-12 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 text-slate-600 font-bold gap-2"
                            >
                                <FileDown className="h-4 w-4" />
                                Export CSV
                            </Button>

                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Filter by USN or Name..."
                                    className="pl-12 pr-6 py-3 h-12 w-80 text-sm border-2 border-slate-100 rounded-2xl focus:border-blue-600/20 focus:bg-white bg-slate-50/50 focus:outline-none transition-all font-medium text-slate-700"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Button variant="outline" size="icon" className="h-12 w-12 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 text-slate-400">
                                <Filter className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="text-center py-24 flex flex-col items-center">
                            <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6 shadow-sm" />
                            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Hydrating All Records...</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] border-b border-slate-100">
                                        <th className="px-8 py-5 text-left font-black w-16">
                                            <button onClick={toggleAll} className="hover:text-blue-600 transition-colors">
                                                {selectedIds.length > 0 && selectedIds.length === filteredRequests.length ? (
                                                    <CheckSquare className="h-5 w-5 text-blue-600" />
                                                ) : (
                                                    <Square className="h-5 w-5" />
                                                )}
                                            </button>
                                        </th>
                                        <th className="px-8 py-5 text-left font-black">Lifecycle</th>
                                        <th className="px-8 py-5 text-left font-black">Identity</th>
                                        <th className="px-8 py-5 text-left font-black">Current Status</th>
                                        <th className="px-8 py-5 text-left font-black">Registered On</th>
                                        <th className="px-8 py-5 text-right font-black">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredRequests.map((req) => (
                                        <tr key={req.id} className="hover:bg-blue-50/20 transition-all duration-300 group">
                                            <td className="px-8 py-6">
                                                <button 
                                                    onClick={(e) => { e.stopPropagation(); toggleSelection(req.id); }} 
                                                    className="text-slate-300 hover:text-blue-600 transition-colors"
                                                >
                                                    {selectedIds.includes(req.id) ? (
                                                        <CheckSquare className="h-5 w-5 text-blue-600" />
                                                    ) : (
                                                        <Square className="h-5 w-5" />
                                                    )}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="font-black text-blue-700 uppercase tracking-tighter">{req.usn}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="font-bold text-slate-900 leading-tight">{req.name}</div>
                                                <div className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter mt-1">{req.email}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border", getStatusStyles(req.status))}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-slate-400 font-bold text-xs font-mono">{new Date(req.created_at).toLocaleDateString()}</div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-white shadow-sm border border-transparent hover:border-blue-100 transition-all rounded-xl"
                                                        onClick={() => handleViewDetails(req)}
                                                        title="View Details"
                                                    >
                                                        <Eye className="h-5 w-5" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-10 w-10 text-slate-400 hover:text-red-600 hover:bg-red-50 shadow-sm border border-transparent hover:border-red-100 transition-all rounded-xl"
                                                        onClick={(e) => { e.stopPropagation(); deleteRequest(req.id); }}
                                                        title="Delete Request"
                                                    >
                                                        <Trash className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredRequests.length === 0 && (
                                <div className="text-center py-20 bg-slate-50/20">
                                    <div className="h-16 w-16 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
                                        <Search className="h-8 w-8 text-slate-200" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">No matching requests</h3>
                                    <p className="text-slate-400 font-medium px-4">Your search didn't return any results in our current database.</p>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

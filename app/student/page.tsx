"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, X, CheckCircle2, ChevronRight, Info, FileText, Loader2, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

export default function StudentDashboard() {
    const [formData, setFormData] = useState({
        name: "",
        usn: "",
        email: "",
        phone: "",
        reason: ""
    })
    const [file, setFile] = useState<File | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [showSuccessModal, setShowSuccessModal] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            let fileUrl = ""

            // 1. Upload file if exists
            if (file) {
                setUploading(true)
                const uploadFormData = new FormData()
                uploadFormData.append('file', file)

                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadFormData
                })

                const uploadData = await uploadRes.json()
                if (uploadRes.ok) {
                    fileUrl = uploadData.fileUrl
                } else {
                    throw new Error(uploadData.error || 'File upload failed')
                }
                setUploading(false)
            }

            // 2. Submit form
            const response = await fetch('/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, fileUrl })
            })

            const data = await response.json()

            if (response.ok) {
                setShowSuccessModal(true)
                setFormData({ name: "", usn: "", email: "", phone: "", reason: "" })
                setFile(null)
                if (fileInputRef.current) fileInputRef.current.value = ""
            } else {
                alert(data.error || 'Failed to submit request')
            }
        } catch (error: any) {
            console.error('Error:', error)
            alert(error.message || 'Failed to submit request')
        } finally {
            setUploading(false)
            setIsSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <div className="min-h-screen bg-slate-900 overflow-x-hidden relative flex flex-col items-center justify-center p-6 lg:p-12 selection:bg-blue-500/30">
            {/* Immersive Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse delay-700" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }} />
            </div>

            {/* Success Modal */}
            {showSuccessModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl flex items-center justify-center z-[100] p-6 font-sans">
                    <div className="bg-white rounded-[3rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.5)] max-w-md w-full p-12 relative animate-in zoom-in-95 duration-500 border-0">
                        <button
                            onClick={() => setShowSuccessModal(false)}
                            className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-all hover:rotate-90"
                        >
                            <X className="h-8 w-8" />
                        </button>

                        <div className="flex flex-col items-center text-center space-y-8">
                            <div className="h-24 w-24 bg-emerald-500/10 rounded-[2rem] flex items-center justify-center shadow-inner border border-emerald-500/20">
                                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none uppercase">Petition Logged</h3>
                                <p className="text-slate-500 font-bold text-lg leading-relaxed">
                                    Your Superset unblock request has been transmitted to the Executive Registry buffer.
                                </p>
                            </div>
                            <Button
                                onClick={() => setShowSuccessModal(false)}
                                className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-black text-white font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all active:scale-95"
                            >
                                Close Terminal
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-4xl w-full space-y-12 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">

                {/* Institution Branding */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 px-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(59,130,246,1)]" />
                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.5em]">Network Sovereignty Hub</span>
                        </div>
                        <h1 className="text-3xl font-black text-white tracking-tighter leading-none uppercase xl:text-4xl">
                            New Horizon <span className="text-blue-500">CDC</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-2 pl-6 rounded-3xl group hover:bg-white/10 transition-all">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Portal Version 4.0.1</span>
                        <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-600/20 group-hover:rotate-6 transition-transform">
                            N
                        </div>
                    </div>
                </div>

                {/* Main Form Architecture */}
                <div className="bg-white/80 backdrop-blur-2xl rounded-[4rem] shadow-[0_64px_128px_-16px_rgba(0,0,0,0.4)] overflow-hidden border border-white/40">
                    <div className="p-16 lg:p-24 space-y-16">
                        <div className="space-y-6 max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] border border-blue-600/10">
                                <Info className="h-3 w-3" /> External Access Protocol
                            </div>
                            <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-[0.9]">Superset Override <br /><span className="text-slate-400">Petition Registry</span></h2>
                            <p className="text-xl text-slate-500 font-bold leading-relaxed">
                                Secure gateway for block incident escalation. All data is cryptographically logged under institutional identity.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-12">
                            <div className="grid gap-12">
                                {/* Identity Cluster */}
                                <div className="grid md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6">Principal Name <span className="text-red-500 ml-1">*</span></label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-50/50 rounded-[2rem] px-8 py-6 focus:border-blue-600/20 focus:bg-white focus:outline-none focus:ring-8 focus:ring-blue-600/5 transition-all text-slate-900 font-black text-lg placeholder:text-slate-200"
                                            placeholder="Alpha Identity..."
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6">USN Identifier <span className="text-red-500 ml-1">*</span></label>
                                        <input
                                            type="text"
                                            name="usn"
                                            value={formData.usn}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-50/50 rounded-[2rem] px-8 py-6 focus:border-blue-600/20 focus:bg-white focus:outline-none focus:ring-8 focus:ring-blue-600/5 transition-all text-slate-900 font-black text-lg uppercase placeholder:text-slate-200"
                                            placeholder="1NH Registry..."
                                        />
                                    </div>
                                </div>

                                {/* Communication Buffer */}
                                <div className="grid md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6">Validated Email <span className="text-red-500 ml-1">*</span></label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-50/50 rounded-[2rem] px-8 py-6 focus:border-blue-600/20 focus:bg-white focus:outline-none focus:ring-8 focus:ring-blue-600/5 transition-all text-slate-900 font-black text-lg placeholder:text-slate-200"
                                            placeholder="network@node.edu..."
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6">Mobile Uplink <span className="text-red-500 ml-1">*</span></label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-50/50 rounded-[2rem] px-8 py-6 focus:border-blue-600/20 focus:bg-white focus:outline-none focus:ring-8 focus:ring-blue-600/5 transition-all text-slate-900 font-black text-lg placeholder:text-slate-200"
                                            placeholder="+91 Critical Path..."
                                        />
                                    </div>
                                </div>

                                {/* Narrative Frame */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block pl-6">Operational Roadblock Narrative <span className="text-red-500 ml-1">*</span></label>
                                    <textarea
                                        name="reason"
                                        value={formData.reason}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-50 border-2 border-slate-50/50 rounded-[2.5rem] px-8 py-8 focus:border-blue-600/20 focus:bg-white focus:outline-none focus:ring-8 focus:ring-blue-600/5 transition-all text-slate-900 font-bold text-lg resize-none h-48 placeholder:text-slate-200"
                                        placeholder="Describe the drive event and technical anomaly..."
                                    ></textarea>
                                </div>

                                {/* Evidence Hub Architecture */}
                                <div className="p-10 bg-slate-900 rounded-[3rem] border-0 space-y-8 relative overflow-hidden group shadow-2xl">
                                    <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
                                    <div className="flex items-center justify-between relative z-10">
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Electronic Evidence Hub</p>
                                            <p className="text-xl font-black text-white tracking-tight">Upload Supporting Artifacts</p>
                                        </div>
                                        <div className="h-12 w-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 text-white/40">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                    </div>

                                    <div className="relative z-10">
                                        <input
                                            type="file"
                                            onChange={handleFileChange}
                                            className="hidden"
                                            ref={fileInputRef}
                                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                        />
                                        {!file ? (
                                            <Button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="w-full h-20 rounded-[1.75rem] border-2 border-dashed border-white/10 bg-white/5 text-white/60 font-black uppercase tracking-[0.3em] text-[11px] hover:bg-white/10 hover:border-blue-500/30 transition-all gap-4 mb-2"
                                            >
                                                <Upload className="h-6 w-6 text-blue-500" /> Executive Scrutiny Portal
                                            </Button>
                                        ) : (
                                            <div className="w-full h-20 rounded-[1.75rem] bg-white border-0 px-8 flex items-center justify-between shadow-2xl">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-600/30">
                                                        <FileText className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <span className="text-sm font-black text-slate-900 uppercase tracking-tighter truncate max-w-[200px] block">{file.name}</span>
                                                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest leading-none mt-1 block">Artifact Buffered</span>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setFile(null)
                                                        if (fileInputRef.current) fileInputRef.current.value = ""
                                                    }}
                                                    className="h-10 w-10 bg-rose-50 rounded-xl text-rose-400 hover:text-rose-600 hover:bg-rose-100 transition-all flex items-center justify-center"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                            </div>
                                        )}
                                        <p className="text-[10px] text-slate-500 font-bold italic tracking-wide text-center mt-6">Cryptographic signature will be applied to all uploaded fragments (Max 10MB)</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-12 flex flex-col items-center gap-8">
                                <Button
                                    type="submit"
                                    className="w-full h-24 rounded-[2rem] bg-blue-600 text-white hover:bg-blue-700 text-sm font-black uppercase tracking-[0.4em] shadow-[0_32px_64px_-12px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 active:scale-[0.98] disabled:opacity-70 group relative overflow-hidden"
                                    disabled={isSubmitting || uploading}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    {isSubmitting || uploading ? (
                                        <div className="flex items-center gap-4 relative z-10">
                                            <Loader2 className="h-6 w-6 animate-spin text-white" />
                                            <span>{uploading ? 'UPLOADING EVIDENCE...' : 'TRANSMITTING PETITION...'}</span>
                                        </div>
                                    ) : (
                                        <span className="relative z-10 flex items-center gap-4">
                                            Commit Official Petition <ChevronRight className="h-6 w-6" />
                                        </span>
                                    )}
                                </Button>
                                <button
                                    type="button"
                                    className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] hover:text-blue-500 transition-colors"
                                    onClick={() => {
                                        setFormData({ name: "", usn: "", email: "", phone: "", reason: "" })
                                        setFile(null)
                                        if (fileInputRef.current) fileInputRef.current.value = ""
                                    }}
                                >
                                    Clear Active Buffer
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="bg-slate-50 p-12 border-t border-slate-100/50 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center border border-slate-200 shadow-sm text-slate-300">
                                <Shield className="h-5 w-5" />
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                                Managed by CDC Infrastructure Division <br />
                                <span className="text-slate-300 italic">NHCE-CDC-2026-PROTOCOL-4</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Load</p>
                                <p className="text-sm font-black text-blue-600 tracking-tighter">OPTIMAL</p>
                            </div>
                            <div className="h-10 w-[2px] bg-slate-200" />
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Encryption</p>
                                <p className="text-sm font-black text-slate-900 tracking-tighter uppercase">AES-256</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

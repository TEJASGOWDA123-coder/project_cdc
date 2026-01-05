"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, X, CheckCircle2, ChevronRight, Info, FileText, Loader2 } from "lucide-react"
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
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            {/* Success Modal */}
            {showSuccessModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full p-10 relative animate-in zoom-in-95 duration-300 border border-slate-200">
                        <button
                            onClick={() => setShowSuccessModal(false)}
                            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>

                        <div className="flex flex-col items-center text-center space-y-6">
                            <div className="h-20 w-20 bg-blue-50 rounded-2xl flex items-center justify-center shadow-inner">
                                <CheckCircle2 className="h-12 w-12 text-blue-600" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Request Logged</h3>
                                <p className="text-slate-500 font-medium">
                                    Your Superset unblock request has been transmitted and queued for administrative review.
                                </p>
                            </div>
                            <Button
                                onClick={() => setShowSuccessModal(false)}
                                className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg shadow-blue-600/20"
                            >
                                Done
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Institution Branding */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-blue-600 p-8 flex items-center justify-between">
                        <div className="space-y-1">
                            <h1 className="text-lg font-black text-white uppercase tracking-[0.2em] opacity-90">
                                New Horizon College of Engineering
                            </h1>
                            <p className="text-blue-200 text-xs font-bold tracking-widest uppercase">Center for Data & Computing</p>
                        </div>
                        <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                            <ChevronRight className="h-6 w-6 text-white" />
                        </div>
                    </div>
                </div>

                {/* Main Form Card */}
                <Card className="shadow-2xl border-0 rounded-3xl overflow-hidden">
                    <CardHeader className="p-10 border-b border-slate-50 bg-white">
                        <div className="flex items-center gap-3 text-blue-600 mb-4 font-black uppercase text-[10px] tracking-[0.3em]">
                            <Info className="h-4 w-4" /> Official Unblock Petition
                        </div>
                        <CardTitle className="text-4xl font-black text-slate-900 tracking-tighter">Superset Access Request</CardTitle>
                        <CardDescription className="text-lg mt-4 text-slate-500 font-medium leading-relaxed">
                            Please provide accurate details of your block incident. This data is recorded under your institutional identity for placement verification.
                        </CardDescription>
                        <div className="mt-6 flex items-center gap-2 text-red-500 font-bold text-xs uppercase tracking-wider">
                            <span className="h-1 w-1 bg-red-500 rounded-full" /> MANDATORY FIELD
                        </div>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="p-10 space-y-8 bg-white">

                            <div className="grid gap-8">
                                {/* Name & USN Row */}
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="group space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block group-focus-within:text-blue-600 transition-colors">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-blue-600/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all text-slate-900 font-bold"
                                            placeholder="Ex: John Doe"
                                        />
                                    </div>
                                    <div className="group space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block group-focus-within:text-blue-600 transition-colors">
                                            University Serial Number
                                        </label>
                                        <input
                                            type="text"
                                            name="usn"
                                            value={formData.usn}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-blue-600/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all text-slate-900 font-bold uppercase"
                                            placeholder="1NHXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                {/* Email & Phone Row */}
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="group space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block group-focus-within:text-blue-600 transition-colors">
                                            Institutional Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-blue-600/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all text-slate-900 font-bold"
                                            placeholder="student@newhorizonindia.edu"
                                        />
                                    </div>
                                    <div className="group space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block group-focus-within:text-blue-600 transition-colors">
                                            Contact Identifier
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-blue-600/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all text-slate-900 font-bold"
                                            placeholder="+91 XXXXX XXXXX"
                                        />
                                    </div>
                                </div>

                                {/* Reason Field */}
                                <div className="group space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block group-focus-within:text-blue-600 transition-colors">
                                        Reason for Blockage
                                    </label>
                                    <textarea
                                        name="reason"
                                        value={formData.reason}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl px-6 py-5 focus:border-blue-600/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all text-slate-900 font-bold resize-none h-40"
                                        placeholder="Briefly explain the drive name and cause of block..."
                                    ></textarea>
                                </div>

                                {/* File Upload */}
                                <div className="p-8 bg-blue-50/50 rounded-[2rem] border-2 border-blue-100/50 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <p className="text-sm font-bold text-slate-900">Supporting Documentation</p>
                                            <p className="text-xs text-slate-400 font-medium italic">Upload proof of drive exclusion or technical errors (Max 10MB)</p>
                                        </div>
                                    </div>

                                    <div className="relative">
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
                                                variant="outline"
                                                className="w-full h-14 rounded-2xl border-2 border-dashed border-blue-200 text-blue-600 font-bold hover:bg-white transition-all gap-3 shadow-md shadow-blue-100/50"
                                            >
                                                <Upload className="h-5 w-5" /> Attach Proof Files
                                            </Button>
                                        ) : (
                                            <div className="w-full h-14 rounded-2xl bg-white border-2 border-blue-600 px-6 flex items-center justify-between shadow-lg shadow-blue-600/10">
                                                <div className="flex items-center gap-3">
                                                    <FileText className="h-5 w-5 text-blue-600" />
                                                    <span className="text-sm font-bold text-slate-700 max-w-[200px] truncate">{file.name}</span>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setFile(null)
                                                        if (fileInputRef.current) fileInputRef.current.value = ""
                                                    }}
                                                    className="p-2 hover:bg-red-50 rounded-full text-slate-400 hover:text-red-500 transition-colors"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 flex flex-col md:flex-row gap-4">
                                <Button
                                    type="submit"
                                    className="flex-1 h-14 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 text-lg font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 disabled:opacity-70"
                                    disabled={isSubmitting || uploading}
                                >
                                    {isSubmitting || uploading ? (
                                        <div className="flex items-center gap-2">
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                            {uploading ? 'Uploading Evidence...' : 'Processing Transaction...'}
                                        </div>
                                    ) : 'Submit Petition'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="h-14 px-8 text-slate-400 font-bold uppercase tracking-widest text-xs hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                                    onClick={() => {
                                        setFormData({ name: "", usn: "", email: "", phone: "", reason: "" })
                                        setFile(null)
                                        if (fileInputRef.current) fileInputRef.current.value = ""
                                    }}
                                >
                                    Reset Form
                                </Button>
                            </div>
                        </CardContent>
                    </form>
                </Card>

                <div className="text-center">
                    <p className="text-slate-300 font-black uppercase text-[10px] tracking-[0.5em]">Security Protocol Active</p>
                </div>

            </div>
        </div>
    )
}

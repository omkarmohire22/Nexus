"use client"

import * as React from "react"
import { Calendar, MapPin, Globe, ExternalLink, Bookmark, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toggleInterest, registerForEvent } from "@/app/actions"
import { toast } from "sonner" // Assuming sonner is available or I'll use alert

export interface Event {
    id: string
    title: string
    description: string
    date: string
    deadline: string
    location?: string | null
    mode: "ONLINE" | "OFFLINE" | "HYBRID"
    url: string
    source: string
    category: string
    tags: string[]
    image?: string | null
    prize?: string | null
    stipend?: string | null
    isSaved?: boolean
    isApplied?: boolean
    trending?: boolean
}

interface EventCardProps {
    event: Event
}

export function EventCard({ event }: EventCardProps) {
    const [isSaving, setIsSaving] = React.useState(false)
    const [isRegistering, setIsRegistering] = React.useState(false)
    const [saved, setSaved] = React.useState(event.isSaved)
    const [applied, setApplied] = React.useState(event.isApplied)

    const isDeadlineSoon = new Date(event.deadline).getTime() - new Date().getTime() < 3 * 24 * 60 * 60 * 1000

    const handleSave = async (e: React.MouseEvent) => {
        e.preventDefault()
        setIsSaving(true)
        try {
            const res = await toggleInterest(event.id)
            if (res.success) {
                setSaved(res.action === "pinned")
            } else if (res.error) {
                alert(res.error)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setIsSaving(false)
        }
    }

    const handleRegister = async (e: React.MouseEvent) => {
        e.preventDefault()
        setIsRegistering(true)
        try {
            const res = await registerForEvent(event.id)
            if (res.success) {
                setApplied(true)
                window.open(event.url, "_blank")
            } else if (res.error) {
                alert(res.error)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setIsRegistering(false)
        }
    }

    return (
        <div className="bg-[#0e0f1a] border border-[#252740] rounded-xl overflow-hidden flex flex-col group hover:border-[#2e3154] transition-all duration-300">
            {/* Image Placeholder / Banner */}
            <div className="h-40 bg-gradient-to-br from-[#1c1e32] to-[#0e0f1a] relative group-hover:from-[#252740] transition-all">
                {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-20">
                        {event.category === "HACKATHON" ? "💻" : event.category === "INTERNSHIP" ? "💼" : "🎨"}
                    </div>
                )}

                <div className="absolute top-3 right-3 flex gap-2">
                    <div className={cn(
                        "px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider shadow-xl backdrop-blur-md border border-white/10",
                        event.source === "UNSTOP" && "bg-blue-500/80 text-white",
                        event.source === "DEVFOLIO" && "bg-indigo-600/80 text-white",
                        event.source === "LINKEDIN" && "bg-sky-700/80 text-white",
                        event.source === "COLLEGE" && "bg-emerald-500/80 text-black"
                    )}>
                        {event.source}
                    </div>
                </div>

                {isDeadlineSoon && (
                    <div className="absolute bottom-3 left-3 bg-red-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-full animate-pulse shadow-lg flex items-center gap-1">
                        <div className="w-1 h-1 bg-white rounded-full" />
                        CLOSING SOON
                    </div>
                )}
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                    <div className="space-y-1">
                        <span className="text-[10px] text-violet-500 font-bold tracking-widest uppercase">{event.category}</span>
                        <h3 className="font-syne text-[17px] font-bold text-[#e2e4f0] group-hover:text-white transition-colors leading-tight line-clamp-2">
                            {event.title}
                        </h3>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={cn(
                            "p-2 rounded-xl border border-[#252740] transition-all transform active:scale-90",
                            saved ? "bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-500/20" : "text-[#5c607e] hover:text-[#e2e4f0] hover:bg-white/[0.05]"
                        )}
                    >
                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bookmark className={cn("w-4 h-4", saved && "fill-current")} />}
                    </button>
                </div>

                <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2.5 text-[13px] text-[#5c607e]">
                        <Calendar className="w-4 h-4 text-violet-500/70" />
                        <span>{new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13px] text-[#5c607e]">
                        {event.mode === "ONLINE" ? <Globe className="w-4 h-4 text-blue-500/70" /> : <MapPin className="w-4 h-4 text-red-500/70" />}
                        <span className="truncate">{event.location || event.mode}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    {event.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-[10px] font-medium bg-[#1c1e32] text-[#818cf8] px-2 py-0.5 rounded-md border border-[#252740]">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="mt-auto flex gap-3 pt-4 border-t border-[#252740]/50">
                    <Button
                        variant="outline"
                        className="flex-1 border-[#252740] text-[#e2e4f0] hover:border-violet-500 hover:text-violet-500 h-9 text-xs font-bold rounded-xl"
                        asChild
                    >
                        <a href={event.url} target="_blank" rel="noopener noreferrer">
                            Details
                        </a>
                    </Button>
                    <Button
                        onClick={handleRegister}
                        disabled={isRegistering || applied}
                        className={cn(
                            "flex-[1.5] h-9 text-xs font-bold rounded-xl shadow-lg transition-all",
                            applied
                                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/10"
                                : "bg-violet-600 text-white hover:bg-violet-700 shadow-violet-500/20"
                        )}
                    >
                        {isRegistering ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin mr-2" />
                        ) : applied ? (
                            <CheckCircle className="w-3.5 h-3.5 mr-2" />
                        ) : null}
                        {applied ? "Registered" : "Register Now"}
                    </Button>
                </div>
            </div>
        </div>
    )
}

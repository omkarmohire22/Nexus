"use client"

import * as React from "react"
import { getEvents, Event } from "@/lib/data"
import { EventCard } from "@/components/events/event-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Search,
    SlidersHorizontal,
    Sparkles,
    Filter,
    Calendar,
    Trophy,
    Briefcase,
    BookOpen,
    Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function EventsPage() {
    const [events, setEvents] = React.useState<Event[]>([])
    const [loading, setLoading] = React.useState(true)
    const [search, setSearch] = React.useState("")
    const [activeCategory, setActiveCategory] = React.useState("ALL")
    const [activeSource, setActiveSource] = React.useState("ALL")

    React.useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true)
            const data = await getEvents()
            setEvents(data)
            setLoading(false)
        }
        fetchEvents()
    }, [])

    const categories = [
        { id: "ALL", label: "All Opportunities", icon: Filter },
        { id: "HACKATHON", label: "Hackathons", icon: Trophy },
        { id: "INTERNSHIP", label: "Internships", icon: Briefcase },
        { id: "WORKSHOP", label: "Workshops", icon: BookOpen },
    ]

    const sources = ["ALL", "UNSTOP", "DEVFOLIO", "LINKEDIN", "COLLEGE"]

    const filteredEvents = events.filter(e => {
        const matchesSearch =
            e.title.toLowerCase().includes(search.toLowerCase()) ||
            e.description.toLowerCase().includes(search.toLowerCase()) ||
            e.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))

        const matchesCategory = activeCategory === "ALL" || e.category === activeCategory
        const matchesSource = activeSource === "ALL" || e.source === activeSource

        return matchesSearch && matchesCategory && matchesSource
    })

    return (
        <div className="bg-[#07080f] min-h-screen">
            <div className="container max-w-[1400px] mx-auto py-10 px-4 md:px-8">
                {/* Header Section */}
                <div className="flex flex-col gap-10 mb-16">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-400 text-xs font-bold tracking-wider uppercase">
                                <Sparkles className="w-3.5 h-3.5" />
                                🚀 Daily Opportunities Aggregate
                            </div>
                            <h1 className="font-syne text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                                Explore your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">future today.</span>
                            </h1>
                            <p className="text-[#5c607e] text-lg max-w-xl">
                                Intelligent de-duplication across all major platforms. Never miss a deadline again.
                            </p>
                        </div>

                        <div className="relative w-full lg:w-[450px] group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3d4060] group-focus-within:text-violet-500 transition-colors" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by skills (React, AI), companies, or titles..."
                                className="pl-12 h-14 bg-[#0e0f1a] border-[#252740] text-[#e2e4f0] focus:border-violet-500/50 focus:ring-violet-500/20 transition-all rounded-2xl text-base shadow-2xl"
                            />
                        </div>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8 border-t border-[#2e3154]/30">
                        <div className="flex gap-2 p-1.5 bg-[#0e0f1a] rounded-2xl border border-[#252740] overflow-x-auto no-scrollbar max-w-full">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={cn(
                                        "flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                                        activeCategory === cat.id
                                            ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                                            : "text-[#5c607e] hover:text-[#e2e4f0] hover:bg-white/[0.03]"
                                    )}
                                >
                                    <cat.icon className="w-4 h-4" />
                                    {cat.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <span className="text-[11px] font-bold text-[#3d4060] uppercase tracking-widest hidden sm:block">Filter Source:</span>
                            <div className="flex gap-2">
                                {sources.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setActiveSource(s)}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all border",
                                            activeSource === s
                                                ? "bg-[#1c1e32] border-[#818cf8] text-[#818cf8]"
                                                : "bg-[#0e0f1a] border-[#252740] text-[#5c607e] hover:border-[#3d4060]"
                                        )}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Events Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="h-[420px] bg-[#0e0f1a] border border-[#252740] rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : filteredEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 border-2 border-dashed border-[#252740] rounded-[40px] bg-[#0e0f1a]/30 backdrop-blur-sm">
                        <div className="w-20 h-20 bg-violet-600/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="w-8 h-8 text-violet-500" />
                        </div>
                        <h3 className="font-syne text-2xl font-bold text-white mb-2">No opportunities found</h3>
                        <p className="text-[#5c607e] max-w-sm mx-auto mb-8">
                            We couldn't find any events matching your current filters. Try resetting or broading your search.
                        </p>
                        <Button
                            variant="outline"
                            onClick={() => { setActiveCategory("ALL"); setActiveSource("ALL"); setSearch(""); }}
                            className="border-[#252740] hover:bg-violet-600 hover:text-white rounded-xl"
                        >
                            Reset All Filters
                        </Button>
                    </div>
                )}

                {/* Stats Footer */}
                {!loading && (
                    <div className="mt-20 pt-10 border-t border-[#252740] flex flex-col md:flex-row justify-between items-center gap-6 text-[#3d4060] font-mono text-[11px] uppercase tracking-[3px]">
                        <div>Showing {filteredEvents.length} of {events.length} opportunities listed</div>
                        <div className="flex gap-8">
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500" /> System Healthy</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-violet-500" /> AI Ranked</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Users, Code, Palette, Database, Brain, ArrowRight } from "lucide-react"
import { useState } from "react"

const MOCK_TEAMMATES = [
    {
        id: "1",
        name: "Priya Sharma",
        initials: "PS",
        skills: ["React", "Figma", "UI/UX"],
        role: "Frontend Developer",
        looking: "Backend Developer for AI Hackathon",
        matchScore: 95,
        color: "bg-pink-500",
    },
    {
        id: "2",
        name: "Arjun Patel",
        initials: "AP",
        skills: ["Python", "TensorFlow", "FastAPI"],
        role: "ML Engineer",
        looking: "Frontend Developer for ML project",
        matchScore: 88,
        color: "bg-blue-500",
    },
    {
        id: "3",
        name: "Sneha Reddy",
        initials: "SR",
        skills: ["Node.js", "PostgreSQL", "Docker"],
        role: "Backend Developer",
        looking: "UI Designer for Startup Weekend",
        matchScore: 82,
        color: "bg-green-500",
    },
    {
        id: "4",
        name: "Rohit Kumar",
        initials: "RK",
        skills: ["Solidity", "Rust", "Web3"],
        role: "Blockchain Developer",
        looking: "Full Stack Dev for Web3 Hackathon",
        matchScore: 76,
        color: "bg-purple-500",
    },
    {
        id: "5",
        name: "Ananya Gupta",
        initials: "AG",
        skills: ["Next.js", "TypeScript", "Prisma"],
        role: "Full Stack Developer",
        looking: "Designer + ML Engineer for GenAI Hack",
        matchScore: 92,
        color: "bg-orange-500",
    },
    {
        id: "6",
        name: "Vikram Singh",
        initials: "VS",
        skills: ["DevOps", "AWS", "Kubernetes"],
        role: "Cloud Engineer",
        looking: "App developers for cloud-native hackathon",
        matchScore: 70,
        color: "bg-cyan-500",
    },
]

const SKILL_FILTERS = [
    { label: "All", icon: Users },
    { label: "Frontend", icon: Code },
    { label: "Backend", icon: Database },
    { label: "Design", icon: Palette },
    { label: "AI/ML", icon: Brain },
]

export default function TeamFinderPage() {
    const [activeFilter, setActiveFilter] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    const filteredTeammates = MOCK_TEAMMATES.filter((t) => {
        const matchesSearch =
            t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
            t.looking.toLowerCase().includes(searchQuery.toLowerCase())

        if (activeFilter === "All") return matchesSearch
        if (activeFilter === "Frontend") return matchesSearch && t.skills.some(s => ["React", "Next.js", "Vue", "Angular", "Figma", "UI/UX", "TypeScript"].includes(s))
        if (activeFilter === "Backend") return matchesSearch && t.skills.some(s => ["Node.js", "Python", "FastAPI", "PostgreSQL", "Docker", "Prisma"].includes(s))
        if (activeFilter === "Design") return matchesSearch && t.skills.some(s => ["Figma", "UI/UX"].includes(s))
        if (activeFilter === "AI/ML") return matchesSearch && t.skills.some(s => ["TensorFlow", "Python", "ML", "AI"].includes(s))
        return matchesSearch
    })

    return (
        <div className="container max-w-screen-xl py-8 md:py-12 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Squad Up 🤝</h1>
                    <p className="text-muted-foreground mt-2">
                        Find the perfect teammates for your next hackathon based on complementary skills.
                    </p>
                </div>
                <Link href="/events">
                    <Button variant="outline">
                        Browse Events <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>

            {/* Search + Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="relative flex-1 w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name, skill, or interest..."
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    {SKILL_FILTERS.map((filter) => (
                        <Button
                            key={filter.label}
                            variant={activeFilter === filter.label ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveFilter(filter.label)}
                            className="transition-all"
                        >
                            <filter.icon className="mr-1.5 h-3.5 w-3.5" />
                            {filter.label}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Teammate Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTeammates.map((teammate) => (
                    <Card key={teammate.id} className="group border-border/40 hover:border-primary/50 hover:shadow-lg transition-all duration-300 dark:hover:shadow-primary/5">
                        <CardHeader className="flex flex-row items-center gap-4 pb-3">
                            <Avatar className="h-12 w-12">
                                <AvatarFallback className={`${teammate.color} text-white font-bold`}>
                                    {teammate.initials}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <CardTitle className="text-base font-semibold truncate group-hover:text-primary transition-colors">
                                    {teammate.name}
                                </CardTitle>
                                <CardDescription className="text-xs truncate">{teammate.role}</CardDescription>
                            </div>
                            <div className="text-right">
                                <div className="text-lg font-bold text-primary">{teammate.matchScore}%</div>
                                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Match</div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                                {teammate.skills.map((skill) => (
                                    <Badge key={skill} variant="secondary" className="text-[11px] px-2 py-0.5 h-auto font-normal">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <span className="text-foreground font-medium">Looking for: </span>
                                {teammate.looking}
                            </p>
                            <Button className="w-full" size="sm">
                                <Users className="mr-2 h-3.5 w-3.5" /> Send Request
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredTeammates.length === 0 && (
                <div className="text-center py-20">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">No teammates found for this filter. Try broadening your search.</p>
                </div>
            )}
        </div>
    )
}

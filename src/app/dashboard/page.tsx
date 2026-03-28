"use client"

import * as React from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    LayoutDashboard,
    Calendar,
    Sparkles,
    User,
    FileSearch,
    BarChart3,
    Bell,
    Bookmark,
    CheckCircle,
    Trophy,
    CalendarCheck,
    Clock,
    Target
} from "lucide-react"
import { PostGenerator } from "@/components/dashboard/post-generator"
import { Profile } from "@/components/dashboard/profile"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
    const { data: session } = useSession()
    const [activeTab, setActiveTab] = React.useState("overview")

    // Functionalities from OpportuNet HTML Summary
    const simulateResume = () => {
        alert("Simulating resume parsing... 📄\nSkills extracted: React, Node.js, Python.\nTarget matches: 85%")
    }

    return (
        <div className="container max-w-screen-xl py-8 space-y-8 mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {session?.user?.name || "Rahul"}!</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="bg-muted px-1.5 py-1 rounded-lg">
                    <TabsTrigger value="overview" className="gap-2">
                        <LayoutDashboard className="h-4 w-4" /> Overview
                    </TabsTrigger>
                    <TabsTrigger value="events" className="gap-2">
                        <Bookmark className="h-4 w-4" /> Saved
                    </TabsTrigger>
                    <TabsTrigger value="generator" className="gap-2">
                        <Sparkles className="h-4 w-4" /> AI LinkedIn
                    </TabsTrigger>
                    <TabsTrigger value="resume" className="gap-2">
                        <FileSearch className="h-4 w-4" /> Resume AI
                    </TabsTrigger>
                    <TabsTrigger value="profile" className="gap-2">
                        <User className="h-4 w-4" /> Profile
                    </TabsTrigger>
                </TabsList>

                {/* OVERVIEW TAB (Previous UI Style) */}
                <TabsContent value="overview" className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Applied Events</CardTitle>
                                <CalendarCheck className="h-4 w-4 text-violet-600" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">12</div>
                                <p className="text-xs text-muted-foreground">+2 from last month</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Wins / Finalists</CardTitle>
                                <Trophy className="h-4 w-4 text-amber-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">3</div>
                                <p className="text-xs text-muted-foreground">Top 10% of users</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
                                <Clock className="h-4 w-4 text-red-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">5</div>
                                <p className="text-xs text-muted-foreground">Next: Flipkart Grid (2 days)</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Profile Score</CardTitle>
                                <BarChart3 className="h-4 w-4 text-emerald-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">85%</div>
                                <div className="mt-2 h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[85%]" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-4 md:grid-cols-7">
                        <Card className="md:col-span-4">
                            <CardHeader>
                                <CardTitle>Recent Activity</CardTitle>
                                <CardDescription>You have applied to 3 events this week.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b pb-4">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">Global AI Hackathon 2026</p>
                                            <p className="text-xs text-muted-foreground">Winner • 2 days ago</p>
                                        </div>
                                        <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200">🏆 1st Place</Badge>
                                    </div>
                                    <div className="flex items-center justify-between border-b pb-4">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">Google Internship Drive</p>
                                            <p className="text-xs text-muted-foreground">Applied • 5 days ago</p>
                                        </div>
                                        <Badge variant="outline">Under Review</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">Smart India Hackathon</p>
                                            <p className="text-xs text-muted-foreground">Registered • 1 week ago</p>
                                        </div>
                                        <Badge variant="secondary">Upcoming</Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="md:col-span-3">
                            <CardHeader>
                                <CardTitle>Recommended for You</CardTitle>
                                <CardDescription>AI-matched based on your React skills.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="rounded-lg border p-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 rounded-md text-blue-600">
                                            <Calendar className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">TCS HackQuest</p>
                                            <p className="text-xs text-muted-foreground">Match: 95%</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">View</Button>
                                </div>
                                <div className="rounded-lg border p-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-purple-100 rounded-md text-purple-600">
                                            <Target className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">Web3 Summit</p>
                                            <p className="text-xs text-muted-foreground">Match: 82%</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">View</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* SAVED EVENTS TAB */}
                <TabsContent value="events" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Saved Opportunities</CardTitle>
                            <CardDescription>Track events you want to apply for later.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-10 text-muted-foreground">
                                <p>You haven't saved any events yet.</p>
                                <Button variant="link" asChild>
                                    <Link href="/events">Browse Events</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* AI GENERATOR TAB */}
                <TabsContent value="generator">
                    <PostGenerator />
                </TabsContent>

                {/* RESUME AI TAB (Functionality from HTML) */}
                <TabsContent value="resume" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>AI Resume Analyzer</CardTitle>
                            <CardDescription>Upload your resume to see how well it matches current opportunities.</CardDescription>
                        </CardHeader>
                        <CardContent className="border-2 border-dashed rounded-xl py-12 flex flex-col items-center justify-center gap-4 bg-muted/20">
                            <div className="h-12 w-12 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
                                <FileSearch className="h-6 w-6" />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold">Drop your resume here (PDF or DOC)</p>
                                <p className="text-sm text-muted-foreground">We'll scan for keywords and score you against 100+ events.</p>
                            </div>
                            <Button onClick={simulateResume}>Upload & Analyze</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* PROFILE TAB */}
                <TabsContent value="profile">
                    <Profile />
                </TabsContent>
            </Tabs>
        </div>
    )
}

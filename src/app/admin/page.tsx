"use client"

import * as React from "react"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "@/components/ui/tabs"
import {
    Button
} from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import {
    Badge
} from "@/components/ui/badge"
import {
    Play,
    Database,
    Server,
    Terminal,
    Activity,
    CheckSquare,
    School,
    Globe,
    AlertTriangle
} from "lucide-react"

export default function AdminDashboard() {
    const [logs, setLogs] = React.useState<string[]>([])
    const [isRunning, setIsRunning] = React.useState(false)
    const [activeTab, setActiveTab] = React.useState("overview")

    const runScraper = async () => {
        setIsRunning(true)
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Starting manual scrape job...`])

        const steps = [
            "Connecting to Devfolio API...",
            "Found 5 new hackathons...",
            "Connecting to Unstop...",
            "Found 3 new internships...",
            "Analyzing descriptions with Gemini AI...",
            "Deduplicating entries...",
            "Updating database...",
            "Job completed successfully."
        ]

        for (const step of steps) {
            await new Promise(r => setTimeout(r, 600))
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${step}`])
        }

        setIsRunning(false)
    }

    return (
        <div className="container max-w-screen-xl py-8 space-y-8 mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">System Administration</h1>
                <p className="text-muted-foreground">Monitor aggregators, database health, and system logs.</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="bg-muted px-1.5 py-1 rounded-lg">
                    <TabsTrigger value="overview" className="gap-2">
                        <Activity className="h-4 w-4" /> Overview
                    </TabsTrigger>
                    <TabsTrigger value="scraper" className="gap-2">
                        <Server className="h-4 w-4" /> Scraper Engine
                    </TabsTrigger>
                    <TabsTrigger value="queue" className="gap-2">
                        <CheckSquare className="h-4 w-4" /> Approval Queue
                    </TabsTrigger>
                    <TabsTrigger value="colleges" className="gap-2">
                        <School className="h-4 w-4" /> Colleges
                    </TabsTrigger>
                    <TabsTrigger value="monitor" className="gap-2">
                        <Globe className="h-4 w-4" /> All Events
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                                <Database className="h-4 w-4 text-violet-600" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">1,248</div>
                                <p className="text-xs text-muted-foreground">+42 this week</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Active Scrapers</CardTitle>
                                <Activity className="h-4 w-4 text-emerald-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">3 / 5</div>
                                <div className="flex gap-1 mt-1">
                                    <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/50">Devfolio</Badge>
                                    <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/50">Unstop</Badge>
                                    <Badge variant="outline" className="text-[10px] text-yellow-500 border-yellow-500/50">LinkedIn</Badge>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Approval Required</CardTitle>
                                <AlertTriangle className="h-4 w-4 text-amber-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">14</div>
                                <p className="text-xs text-muted-foreground">Pending verification</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>System Health</CardTitle>
                            <CardDescription>Server performance and database connectivity.</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[200px] flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/20">
                            <p className="text-muted-foreground font-mono">Uptime: 12d 4h 22m | Latency: 45ms | DB Connected</p>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="scraper" className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card className="h-[400px] flex flex-col">
                            <CardHeader>
                                <CardTitle>Manual Scraper Trigger</CardTitle>
                                <CardDescription>Force run the aggregation engine immediately.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex items-center justify-center flex-1">
                                <Button size="lg" onClick={runScraper} disabled={isRunning} className="w-full max-w-xs h-16 text-lg bg-violet-600 hover:bg-violet-700">
                                    {isRunning ? (
                                        <>Running Engine...</>
                                    ) : (
                                        <><Play className="mr-2 h-6 w-6" /> Run Aggregator Now</>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="h-[400px] flex flex-col bg-zinc-950 text-emerald-400 font-mono text-sm border-zinc-800 shadow-2xl">
                            <CardHeader className="border-b border-zinc-800 pb-2">
                                <CardTitle className="text-zinc-400 flex items-center gap-2">
                                    <Terminal className="h-4 w-4" /> System Logs
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-thin scrollbar-thumb-zinc-800">
                                <div className="text-zinc-500">[System] Initialized aggregator v2.4...</div>
                                {logs.map((log, i) => (
                                    <div key={i}>{log}</div>
                                ))}
                                {isRunning && <div className="animate-pulse">_</div>}
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="queue">
                    <Card>
                        <CardHeader>
                            <CardTitle>Approval Queue</CardTitle>
                            <CardDescription>Verify events submitted by college admins and scrapers.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-20 text-muted-foreground">
                                <p>All items have been reviewed. Queue is empty!</p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="colleges">
                    <Card>
                        <CardHeader>
                            <CardTitle>Registered Colleges</CardTitle>
                            <CardDescription>Manage college profiles and verification status.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <p className="font-semibold">NMIMS Mumbai</p>
                                        <p className="text-xs text-muted-foreground">Member since 2024</p>
                                    </div>
                                    <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200">Verified</Badge>
                                </div>
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <p className="font-semibold">VIT Vellore</p>
                                        <p className="text-xs text-muted-foreground">Pending verification</p>
                                    </div>
                                    <Button size="sm" variant="outline">Verify</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="monitor">
                    <Card>
                        <CardHeader>
                            <CardTitle>Event Inventory</CardTitle>
                            <CardDescription>Browse all 1,248 events currently in the database.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <div className="grid grid-cols-4 p-4 font-semibold text-sm border-b bg-muted/50">
                                    <div>Title</div>
                                    <div>Source</div>
                                    <div>Category</div>
                                    <div>Action</div>
                                </div>
                                <div className="p-4 text-sm text-center text-muted-foreground">
                                    Table component ready for Prisma data.
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

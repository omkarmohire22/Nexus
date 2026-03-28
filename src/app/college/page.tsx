"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "@/components/ui/tabs"
import {
    PlusSquare,
    ListTodo,
    BarChart3,
    GraduationCap,
    Bell,
    LayoutDashboard,
    AlertCircle
} from "lucide-react"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function CollegeDashboard() {
    const { data: session } = useSession()
    const [activeTab, setActiveTab] = React.useState("overview")

    return (
        <div className="container max-w-screen-xl py-8 space-y-8 mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">College Administration</h1>
                <p className="text-muted-foreground">Manage events and participation for {session?.user?.name || "NMIMS Mumbai"}.</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="bg-muted px-1.5 py-1 rounded-lg">
                    <TabsTrigger value="overview" className="gap-2">
                        <LayoutDashboard className="h-4 w-4" /> Overview
                    </TabsTrigger>
                    <TabsTrigger value="post" className="gap-2">
                        <PlusSquare className="h-4 w-4" /> Post Event
                    </TabsTrigger>
                    <TabsTrigger value="manage" className="gap-2">
                        <ListTodo className="h-4 w-4" /> Manage
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="gap-2">
                        <BarChart3 className="h-4 w-4" /> Analytics
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Published Events</CardTitle>
                                <PlusSquare className="h-4 w-4 text-violet-600" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">8</div>
                                <p className="text-xs text-muted-foreground">3 currently active</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
                                <BarChart3 className="h-4 w-4 text-emerald-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">452</div>
                                <p className="text-xs text-muted-foreground">+85 from last week</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                                <AlertCircle className="h-4 w-4 text-amber-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">12</div>
                                <p className="text-xs text-muted-foreground">Achievements to verify</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Event Status</CardTitle>
                            <CardDescription>Performance of your last 3 postings.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <p className="font-semibold text-sm">NMIMS Hackathon 2025</p>
                                    <p className="text-xs text-muted-foreground">Ends in 2 days</p>
                                </div>
                                <Badge>120 Registered</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <p className="font-semibold text-sm">Web Design Workshop</p>
                                    <p className="text-xs text-muted-foreground">Completed</p>
                                </div>
                                <Badge variant="secondary">45 Attended</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="post">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post New Event</CardTitle>
                            <CardDescription>Create an opportunity for your students and the wider network.</CardDescription>
                        </CardHeader>
                        <CardContent className="py-10 text-center border-2 border-dashed rounded-lg bg-muted/20">
                            <Button size="lg" className="bg-violet-600 hover:bg-violet-700">
                                Open Editor
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="manage">
                    <div className="p-10 text-center text-muted-foreground">
                        Event management table ready for implementation.
                    </div>
                </TabsContent>

                <TabsContent value="analytics">
                    <div className="p-10 text-center text-muted-foreground">
                        Advanced analytics dashboard for college performance.
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}

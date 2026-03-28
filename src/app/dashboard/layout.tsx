"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import { LayoutDashboard, Compass, Bookmark, Sparkles, FileSearch, TrendingUp, Bell } from "lucide-react"
import PortalSidebar from "@/components/layout/portal-sidebar"
import { redirect } from "next/navigation"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession()

    if (status === "loading") return null

    // For safety, but PortalSwitcher handles navigation
    // if (session?.user?.role !== "STUDENT" && session?.user?.role !== "SUPER_ADMIN") {
    //     redirect("/")
    // }

    const sections = [
        {
            title: "Overview",
            items: [
                { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                { name: "Discover Events", href: "/events", icon: Compass },
                { name: "Saved", href: "/dashboard/saved", icon: Bookmark, badge: 3 },
            ]
        },
        {
            title: "AI Tools",
            items: [
                { name: "LinkedIn Generator", href: "/dashboard/linkedin", icon: Sparkles },
                { name: "Resume Analyzer", href: "/dashboard/resume", icon: FileSearch },
            ]
        },
        {
            title: "Career",
            items: [
                { name: "Progress Tracker", href: "/dashboard/progress", icon: TrendingUp },
                { name: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: 4 },
            ]
        }
    ]

    return (
        <div className="flex min-h-screen bg-[#07080f]">
            <PortalSidebar
                sections={sections}
                role="student"
                userName={session?.user?.name || "Rahul Kumar"}
                userSubtitle={`${session?.user?.collegeName || "MCA"}·Yr${session?.user?.year || 2}`}
            />
            <main className="flex-1 overflow-y-auto">
                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}

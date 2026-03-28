"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import { LayoutDashboard, Server, CheckSquare, School, Globe, AlertTriangle } from "lucide-react"
import PortalSidebar from "@/components/layout/portal-sidebar"
import { redirect } from "next/navigation"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession()

    if (status === "loading") return null

    const sections = [
        {
            title: "Platform",
            items: [
                { name: "Overview", href: "/admin", icon: LayoutDashboard },
                { name: "Scraper Engine", href: "/admin/scraper", icon: Server },
            ]
        },
        {
            title: "Moderation",
            items: [
                { name: "Approval Queue", href: "/admin/queue", icon: CheckSquare, badge: 5, badgeColor: "bg-[#fbbf24]" },
                { name: "Colleges", href: "/admin/colleges", icon: School },
            ]
        },
        {
            title: "Data",
            items: [
                { name: "All Events", href: "/admin/events", icon: Globe },
                { name: "Duplicates", href: "/admin/duplicates", icon: AlertTriangle, badge: 3 },
            ]
        }
    ]

    return (
        <div className="flex min-h-screen bg-[#07080f]">
            <PortalSidebar
                sections={sections}
                role="admin"
                userName="Super Admin"
                userSubtitle="Full Access"
            />
            <main className="flex-1 overflow-y-auto">
                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}

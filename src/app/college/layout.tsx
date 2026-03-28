"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import { LayoutDashboard, PlusSquare, ListTodo, BarChart3, GraduationCap, Bell } from "lucide-react"
import PortalSidebar from "@/components/layout/portal-sidebar"
import { redirect } from "next/navigation"

export default function CollegeLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession()

    if (status === "loading") return null

    const sections = [
        {
            title: "Dashboard",
            items: [
                { name: "Overview", href: "/college", icon: LayoutDashboard },
            ]
        },
        {
            title: "Events",
            items: [
                { name: "Post New Event", href: "/college/post", icon: PlusSquare },
                { name: "Manage Events", href: "/college/manage", icon: ListTodo },
                { name: "Analytics", href: "/college/analytics", icon: BarChart3 },
            ]
        },
        {
            title: "Account",
            items: [
                { name: "College Profile", href: "/college/profile", icon: GraduationCap },
                { name: "Notifications", href: "/college/notifications", icon: Bell, badge: 2, badgeColor: "bg-[#fbbf24]" },
            ]
        }
    ]

    return (
        <div className="flex min-h-screen bg-[#07080f]">
            <PortalSidebar
                sections={sections}
                role="college"
                userName={session?.user?.name || "NMIMS Mumbai"}
                userSubtitle="✓ Verified College"
            />
            <main className="flex-1 overflow-y-auto">
                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}

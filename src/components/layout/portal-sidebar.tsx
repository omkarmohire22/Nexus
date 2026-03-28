"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useSession } from "next-auth/react"

interface SidebarItem {
    name: string
    href: string
    icon: React.ElementType
    badge?: string | number
    badgeColor?: string
}

interface SidebarSection {
    title: string
    items: SidebarItem[]
}

interface PortalSidebarProps {
    sections: SidebarSection[]
    role: "student" | "college" | "admin"
    userName: string
    userSubtitle: string
}

export default function PortalSidebar({ sections, role, userName, userSubtitle }: PortalSidebarProps) {
    const pathname = usePathname()
    const { data: session } = useSession()

    const roleColors = {
        student: { accent: "var(--accent)", dim: "var(--accent-dim)" },
        college: { accent: "var(--purple)", dim: "var(--purple-dim)" },
        admin: { accent: "var(--amber)", dim: "var(--amber-dim)" }
    }

    const currentColors = roleColors[role]

    return (
        <aside className="w-[220px] shrink-0 bg-[#0e0f1a] border-r border-[#252740] flex flex-col sticky top-[52px] h-[calc(100vh-52px)] overflow-y-auto py-4 font-sans focus:outline-none">
            {sections.map((section, idx) => (
                <div key={idx} className="mb-4">
                    <div className="px-4 py-2 text-[9px] text-[#3d4060] tracking-[2px] uppercase font-mono mt-2">
                        {section.title}
                    </div>
                    {section.items.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2.5 px-4 py-2.5 cursor-pointer text-[13.5px] font-normal transition-all duration-150 border-l-2",
                                    isActive
                                        ? "text-[#e2e4f0] bg-opacity-10 border-l-current"
                                        : "text-[#5c607e] border-l-transparent hover:text-[#e2e4f0] hover:bg-white/[0.02]"
                                )}
                                style={isActive ? {
                                    borderLeftColor: currentColors.accent,
                                    backgroundColor: currentColors.dim
                                } : {}}
                            >
                                <item.icon className="w-[18px] h-[18px] text-center shrink-0" />
                                <span>{item.name}</span>
                                {item.badge && (
                                    <span className={cn(
                                        "ml-auto text-[9px] px-1.5 py-0.5 rounded-full font-mono text-white",
                                        item.badgeColor || "bg-[#f87171]"
                                    )}>
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        )
                    })}
                </div>
            ))}

            <div className="mt-auto p-3.5 border-t border-[#252740]">
                <div className="flex items-center gap-2.5">
                    <div
                        className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[13px] font-bold text-black"
                        style={{ background: `linear-gradient(135deg, ${currentColors.accent}, #818cf8)` }}
                    >
                        {userName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <div className="text-[13px] font-medium text-[#e2e4f0]">{userName}</div>
                        <div className="text-[11px] text-[#5c607e] font-mono">{userSubtitle}</div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

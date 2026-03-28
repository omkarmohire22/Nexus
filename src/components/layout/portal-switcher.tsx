"use client"

import * as React from "react"
import { useSession, signIn } from "next-auth/react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"

export default function PortalSwitcher() {
    const { data: session } = useSession()
    const pathname = usePathname()
    const router = useRouter()

    const portals = [
        { id: "student", label: "Student Portal", role: "STUDENT", color: "#6ee7b7", href: "/dashboard" },
        { id: "college", label: "College Admin", role: "COLLEGE_ADMIN", color: "#818cf8", href: "/college" },
        { id: "admin", label: "Super Admin", role: "SUPER_ADMIN", color: "#fbbf24", href: "/admin" },
    ]

    const activePortal = portals.find(p => pathname.startsWith(p.href)) || portals[0]

    const handleSwitch = (href: string) => {
        router.push(href)
    }

    // Don't show on landing page if not requested, or maybe always show as per prototype
    // Prototype says it's fixed at top.

    return (
        <div className="fixed top-0 left-0 right-0 z-[1000] bg-[#07080f]/95 border-b border-[#252740] backdrop-blur-xl flex items-center px-6 h-[52px]">
            <div className="font-syne text-[17px] font-extrabold text-[#6ee7b7] tracking-tight mr-7 flex items-center gap-2">
                OpportuNet <span className="text-[#5c607e] font-normal text-[13px] tracking-normal">Platform</span>
            </div>

            <div className="flex gap-0.5 bg-[#151625] border border-[#252740] rounded-lg p-[3px]">
                {portals.map((portal) => {
                    const isActive = pathname.startsWith(portal.href)
                    return (
                        <button
                            key={portal.id}
                            onClick={() => handleSwitch(portal.href)}
                            className={cn(
                                "px-4 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 flex items-center gap-1.5 border-0 bg-transparent cursor-pointer",
                                isActive ? "bg-[#1c1e32] text-[#e2e4f0]" : "text-[#5c607e] hover:text-[#e2e4f0]"
                            )}
                        >
                            <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: portal.color }}
                            />
                            {portal.label}
                        </button>
                    )
                })}
            </div>

            <div className="ml-auto flex items-center gap-2.5">
                <span className="text-[12px] text-[#5c607e] font-mono whitespace-nowrap hidden sm:inline">
                    {session?.user?.role || "GUEST"} · {session?.user?.name || "Anonymous"}
                </span>
                <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-black"
                    style={{ background: activePortal.color }}
                >
                    {session?.user?.name?.substring(0, 2).toUpperCase() || "GA"}
                </div>
            </div>
        </div>
    )
}

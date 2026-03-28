import * as React from "react"
import { cn } from "@/lib/utils"

interface NotificationItemProps {
    type: "deadline" | "match" | "college" | "trend" | "info"
    title: string
    message: string | React.ReactNode
    time?: string
    isUnread?: boolean
    action?: React.ReactNode
    role?: "student" | "college" | "admin"
}

export function NotificationItem({ type, title, message, time, isUnread, action, role = "student" }: NotificationItemProps) {
    const config = {
        deadline: { icon: "🔥", bg: "bg-[#f87171]/10", border: "border-l-[#f87171]" },
        match: { icon: "✦", bg: "bg-[#6ee7b7]/10", border: "border-l-[#6ee7b7]" },
        college: { icon: "🏫", bg: "bg-[#818cf8]/10", border: "border-l-[#818cf8]" },
        trend: { icon: "📊", bg: "bg-[#fbbf24]/10", border: "border-l-[#fbbf24]" },
        info: { icon: "ℹ️", bg: "bg-[#60a5fa]/10", border: "border-l-[#60a5fa]" },
    }

    const { icon, bg, border } = config[type]

    return (
        <div className={cn(
            "flex gap-3 p-3.5 rounded-xl border border-[#252740] bg-[#0e0f1a] mb-2.5 transition-all hover:border-[#2e3154]",
            isUnread && "border-l-3",
            isUnread && border
        )}>
            <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0",
                bg
            )}>
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-medium text-[#e2e4f0] mb-0.5">{title}</div>
                <div className="text-[12px] text-[#5c607e] leading-relaxed">{message}</div>
                {time && <div className="text-[10.5px] text-[#3d4060] font-mono mt-1">{time}</div>}
            </div>
            {action && (
                <div className="flex items-center ml-2">
                    {action}
                </div>
            )}
        </div>
    )
}

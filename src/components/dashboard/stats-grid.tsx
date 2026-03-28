import * as React from "react"
import { cn } from "@/lib/utils"

interface StatItem {
    label: string
    value: string | number
    change?: string
    changeType?: "positive" | "negative" | "neutral" | "purple"
    icon?: React.ReactNode
}

interface StatsGridProps {
    stats: StatItem[]
}

export function StatsGrid({ stats }: StatsGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-[#0e0f1a] border border-[#252740] rounded-xl p-4.5 relative overflow-hidden group hover:border-[#2e3154] transition-colors">
                    <div className="text-[10px] text-[#5c607e] uppercase tracking-[1.5px] font-mono mb-1.5">
                        {stat.label}
                    </div>
                    <div className="font-syne text-3xl font-extrabold text-[#e2e4f0] leading-none mb-1.5">
                        {stat.value}
                    </div>
                    {stat.change && (
                        <div className={cn(
                            "text-[11.5px]",
                            stat.changeType === "positive" && "text-[#6ee7b7]",
                            stat.changeType === "negative" && "text-[#f87171]",
                            stat.changeType === "purple" && "text-[#818cf8]",
                            stat.changeType === "neutral" && "text-[#5c607e]"
                        )}>
                            {stat.change}
                        </div>
                    )}
                    {stat.icon && (
                        <div className="absolute right-3.5 top-3.5 text-2xl opacity-[0.12] transition-opacity group-hover:opacity-20">
                            {stat.icon}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}

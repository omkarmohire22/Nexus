import * as React from "react"

interface SectionHeaderProps {
    title: string
    subtitle?: string
    rightAction?: React.ReactNode
}

export function SectionHeader({ title, subtitle, rightAction }: SectionHeaderProps) {
    return (
        <div className="flex justify-between items-start mb-6">
            <div>
                <h1 className="font-syne text-2xl font-extrabold tracking-tight text-[#e2e4f0]">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-[13px] text-[#5c607e] mt-0.5">
                        {subtitle}
                    </p>
                )}
            </div>
            {rightAction && (
                <div>{rightAction}</div>
            )}
        </div>
    )
}

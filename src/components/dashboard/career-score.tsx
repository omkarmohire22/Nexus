"use client"

import * as React from "react"

export function CareerScore({ score = 79 }: { score?: number }) {
    const circumference = 2 * Math.PI * 45
    const offset = circumference - (score / 100) * circumference

    return (
        <div className="bg-[#0e0f1a] border border-[#252740] rounded-xl p-5 flex flex-col md:flex-row gap-7 items-center mb-5">
            <div className="relative w-[110px] h-[110px] shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                        className="fill-none stroke-[#1c1e32] stroke-[8]"
                        cx="50" cy="50" r="45"
                    />
                    <circle
                        className="fill-none stroke-[#6ee7b7] stroke-[8] transition-all duration-1000 ease-out"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        cx="50" cy="50" r="45"
                        style={{ filter: "drop-shadow(0 0 6px rgba(110,231,183,0.4))" }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="font-syne text-[26px] font-extrabold text-[#6ee7b7] leading-none">{score}</div>
                    <div className="text-[10px] text-[#5c607e]">/ 100</div>
                </div>
            </div>

            <div className="flex-1 w-full">
                <h3 className="font-syne text-[17px] font-bold text-[#e2e4f0] mb-1">Career Health Score</h3>
                <p className="text-[13px] text-[#5c607e] mb-3.5">Upload your resume to push past 85 — placement ready zone.</p>

                <div className="space-y-2.5">
                    <ScoreProgress label="Participation" current={23} total={30} delay="0s" />
                    <ScoreProgress label="Hackathon Wins" current={20} total={20} delay="0.15s" />
                    <ScoreProgress label="Internships" current={20} total={20} delay="0.3s" />
                    <ScoreProgress label="Profile Completeness" current={16} total={30} delay="0.45s" />
                </div>
            </div>
        </div>
    )
}

function ScoreProgress({ label, current, total, delay }: { label: string, current: number, total: number, delay: string }) {
    const percentage = (current / total) * 100
    return (
        <div>
            <div className="flex justify-between text-[12px] text-[#5c607e] mb-1">
                <span>{label}</span>
                <span className="text-[#e2e4f0]">{current}/{total}</span>
            </div>
            <div className="h-1.5 bg-[#1c1e32] rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-[#818cf8] to-[#6ee7b7] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%`, transitionDelay: delay }}
                />
            </div>
        </div>
    )
}

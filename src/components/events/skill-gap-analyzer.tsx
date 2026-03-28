"use client"

import { useState } from "react"
import { Event } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, ChevronRight, Loader2, Sparkles, XCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Progress } from "@/components/ui/progress"

interface SkillGapAnalyzerProps {
    event: Event
}

export function SkillGapAnalyzer({ event }: SkillGapAnalyzerProps) {
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [showResults, setShowResults] = useState(false)

    const handleAnalyze = () => {
        setIsAnalyzing(true)
        // Simulate AI analysis delay
        setTimeout(() => {
            setIsAnalyzing(false)
            setShowResults(true)
        }, 2000)
    }

    // Mock AI Analysis Data
    const analysis = {
        compatibilityScore: 72,
        missingSkills: ["GraphQL", "Advanced TypeScript"],
        matchingSkills: ["React", "Next.js", "Tailwind CSS"],
        roadmap: [
            {
                step: 1,
                title: "Master GraphQL Basics",
                description: "Learn how to query data efficiently using GraphQL.",
                duration: "2 Days",
                status: "pending"
            },
            {
                step: 2,
                title: "TypeScript Generics",
                description: "Deep dive into advanced TS concepts required for this hackathon.",
                duration: "1 Day",
                status: "pending"
            },
            {
                step: 3,
                title: "Build a Mini Project",
                description: "Create a small app using the tech stack to practice.",
                duration: "3 Days",
                status: "locked"
            }
        ]
    }

    return (
        <Card className="w-full border-blue-500/20 bg-gradient-to-br from-background to-blue-500/5 shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-primary">
                    <Sparkles className="h-5 w-5 text-blue-500" />
                    AI Skill-Gap Analysis
                </CardTitle>
                <CardDescription>
                    Not sure if you're ready? Let our AI analyze the requirements against your profile.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {!showResults ? (
                    <div className="flex flex-col items-center justify-center space-y-4 py-6">
                        {isAnalyzing ? (
                            <div className="flex flex-col items-center gap-2">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                <p className="text-sm text-muted-foreground animate-pulse">
                                    Analyzing event requirements...
                                </p>
                            </div>
                        ) : (
                            <Button
                                onClick={handleAnalyze}
                                size="lg"
                                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg transition-all hover:scale-105"
                            >
                                <Sparkles className="mr-2 h-4 w-4" />
                                Analyze My Fit
                            </Button>
                        )}
                    </div>
                ) : (
                    <AnimatePresence>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            {/* Score Section */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">Match Probability</span>
                                    <span className="font-bold text-primary">{analysis.compatibilityScore}%</span>
                                </div>
                                <Progress value={analysis.compatibilityScore} className="h-2" />
                            </div>

                            {/* Skills Grid */}
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="rounded-lg border bg-background/50 p-4">
                                    <h4 className="flex items-center gap-2 font-medium text-green-600 mb-3">
                                        <CheckCircle2 className="h-4 w-4" /> Your Strengths
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {analysis.matchingSkills.map((skill) => (
                                            <span key={skill} className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-lg border bg-background/50 p-4">
                                    <h4 className="flex items-center gap-2 font-medium text-amber-600 mb-3">
                                        <XCircle className="h-4 w-4" /> Gap Areas
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {analysis.missingSkills.map((skill) => (
                                            <span key={skill} className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Roadmap */}
                            <div className="pt-4">
                                <h3 className="font-semibold mb-4 text-lg">Your Path to Win 🏆</h3>
                                <div className="relative space-y-0 pl-4 border-l-2 border-muted">
                                    {analysis.roadmap.map((step, index) => (
                                        <div key={index} className="relative pb-6 last:pb-0">
                                            <span className="absolute -left-[21px] flex h-10 w-10 items-center justify-center rounded-full border bg-background shadow-sm">
                                                {step.step}
                                            </span>
                                            <div className="ml-6 space-y-1">
                                                <h4 className="text-sm font-semibold">{step.title}</h4>
                                                <p className="text-sm text-muted-foreground">{step.description}</p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded-sm bg-secondary text-secondary-foreground">
                                                        {step.duration}
                                                    </span>
                                                    {step.status === "pending" && (
                                                        <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                                                            Start Learning <ChevronRight className="h-3 w-3 ml-1" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                )}
            </CardContent>
        </Card>
    )
}

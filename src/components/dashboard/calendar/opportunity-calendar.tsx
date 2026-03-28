"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card"
import { CalendarIcon, Clock, MapPin } from "lucide-react"

// Mock event data structure
interface CalendarEvent {
    id: string
    title: string
    date: Date
    type: "deadline" | "event" | "result"
    description?: string
}

const events: CalendarEvent[] = [
    {
        id: "1",
        title: "Global AI Hackathon",
        date: new Date(2026, 2, 15), // March 15, 2026
        type: "event",
        description: "48-hour challenge to build AGI applications."
    },
    {
        id: "2",
        title: "Google Internship Application Deadline",
        date: new Date(2026, 3, 1), // April 1, 2026
        type: "deadline",
        description: "Submit your resume before 11:59 PM."
    },
    {
        id: "3",
        title: "Web3 Summit",
        date: new Date(2026, 2, 20), // March 20, 2026
        type: "event",
        description: "Future of dApps conference."
    },
    {
        id: "4",
        title: "CodeChef Monthly",
        date: new Date(2026, 1, 28), // Feb 28, 2026
        type: "event",
        description: "Competitive programming contest."
    }
]

export function OpportunityCalendar() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())

    // Function to check if a day has events
    const hasEvent = (day: Date) => {
        return events.some(event =>
            event.date.getDate() === day.getDate() &&
            event.date.getMonth() === day.getMonth() &&
            event.date.getFullYear() === day.getFullYear()
        )
    }

    const getEventsForDay = (day: Date) => {
        return events.filter(event =>
            event.date.getDate() === day.getDate() &&
            event.date.getMonth() === day.getMonth() &&
            event.date.getFullYear() === day.getFullYear()
        )
    }

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Schedule</CardTitle>
                    <CardDescription>Track application deadlines and event dates.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border shadow-sm"
                        modifiers={{ hasEvent: (date) => hasEvent(date) }}
                        modifiersClassNames={{
                            hasEvent: "after:content-[''] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full"
                        }}
                    />
                </CardContent>
            </Card>

            <Card className="h-full">
                <CardHeader>
                    <CardTitle>
                        {date ? date.toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric' }) : "Select a date"}
                    </CardTitle>
                    <CardDescription>
                        {date ? "Events scheduled for this day" : "Click on a date to see details"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {date ? (
                        <div className="space-y-4">
                            {getEventsForDay(date).length > 0 ? (
                                getEventsForDay(date).map((event) => (
                                    <div key={event.id} className="flex items-start gap-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                                        <div className={`mt-1 h-2 w-2 rounded-full ${event.type === 'deadline' ? 'bg-red-500' :
                                            event.type === 'result' ? 'bg-green-500' :
                                                'bg-blue-500'
                                            }`} />
                                        <div className="space-y-1">
                                            <h4 className="font-semibold leading-none">{event.title}</h4>
                                            <p className="text-sm text-muted-foreground">{event.description}</p>
                                            <div className="flex gap-2 mt-2">
                                                <Badge variant="outline" className="text-xs font-normal">
                                                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                                                </Badge>
                                                <div className="flex items-center text-xs text-muted-foreground">
                                                    <Clock className="mr-1 h-3 w-3" />
                                                    All Day
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex h-[200px] flex-col items-center justify-center gap-2 text-center text-muted-foreground">
                                    <CalendarIcon className="h-8 w-8 opacity-50" />
                                    <p>No events scheduled for this day.</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex h-[200px] items-center justify-center text-muted-foreground">
                            Select a date from the calendar
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

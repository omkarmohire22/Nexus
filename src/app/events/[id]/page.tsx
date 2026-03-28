
import { getEventById } from "@/lib/data"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, ExternalLink, Share2, Tag } from "lucide-react"
import { SkillGapAnalyzer } from "@/components/events/skill-gap-analyzer"
import Link from "next/link"
import Image from "next/image"

interface EventPageProps {
    params: {
        id: string
    }
}

export default async function EventPage({ params }: EventPageProps) {
    const event = await getEventById(params.id)

    if (!event) {
        notFound()
    }

    return (
        <div className="container max-w-screen-xl py-10 space-y-8">
            {/* Header Section */}
            <div className="relative h-[300px] w-full rounded-xl overflow-hidden shadow-2xl">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8 flex flex-col justify-end">
                    <div className="space-y-4">
                        <Badge className="bg-primary/80 hover:bg-primary backdrop-blur-sm text-primary-foreground border-none">
                            {event.category}
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                            {event.title}
                        </h1>
                        <div className="flex flex-wrap gap-4 text-white/90">
                            <div className="flex items-center gap-2 text-sm md:text-base">
                                <Calendar className="h-5 w-5" />
                                {new Date(event.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </div>
                            <div className="flex items-center gap-2 text-sm md:text-base">
                                <MapPin className="h-5 w-5" />
                                {event.location}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight">Event Details</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {event.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SkillGapAnalyzer event={event} />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold flex items-center gap-2">
                            <Tag className="h-5 w-5" />
                            Skills & Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {event.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="rounded-xl bg-card border p-6 shadow-sm space-y-6">
                        <div className="space-y-2">
                            <Button className="w-full text-lg py-6" size="lg" asChild>
                                <Link href={event.url} target="_blank">
                                    Apply Now
                                    <ExternalLink className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button variant="outline" className="w-full" size="lg">
                                <Share2 className="mr-2 h-4 w-4" />
                                Share Event
                            </Button>
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                            <h4 className="font-semibold">Hosted by</h4>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                    {event.source[0]}
                                </div>
                                <div>
                                    <p className="font-medium">{event.source}</p>
                                    <p className="text-xs text-muted-foreground">Trusted Platform</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

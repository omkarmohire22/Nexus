
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Globe, MapPin, Share2 } from "lucide-react"

interface EventProps {
    event: {
        id: string
        title: string
        description: string
        date: string
        location: string
        url: string
        source: string
        category: string // Enforce string type
        tags: string[]
        image?: string
    }
}

export function EventCard({ event }: EventProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        })
    }

    return (
        <Card className="flex flex-col h-full overflow-hidden border-border/40 transition-all hover:border-primary/50 hover:shadow-lg dark:hover:shadow-primary/5 group">
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
                {event.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-secondary text-secondary-foreground">
                        <span className="text-xl font-bold">{event.category}</span>
                    </div>
                )}
                <div className="absolute top-2 right-2 z-10">
                    <Badge variant="secondary" className="backdrop-blur-md bg-background/80 shadow-sm border-border/50">
                        {event.category}
                    </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="line-clamp-2 text-lg md:text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                        {event.title}
                    </CardTitle>
                </div>
                <CardDescription className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-muted-foreground/80">
                    Source: {event.source}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4 pb-3">
                <p className="line-clamp-3 text-sm text-balance text-muted-foreground">
                    {event.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                    {event.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px] px-2 py-0.5 h-auto font-normal bg-muted/50">
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 pt-0 mt-auto">
                <div className="w-full flex justify-between items-center text-sm text-muted-foreground border-t pt-3">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="truncate max-w-[100px]">{event.location}</span>
                    </div>
                </div>
                <div className="flex w-full gap-2">
                    <Button className="flex-1 w-full" asChild size="sm">
                        <a href={event.url} target="_blank" rel="noopener noreferrer">
                            Visit <Globe className="ml-2 h-3.5 w-3.5" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" title="Share">
                        <Share2 className="h-4 w-4" />
                    </Button>
                </div>
            </CardFooter>
        </Card>
    )
}

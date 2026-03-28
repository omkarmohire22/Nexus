import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function Footer() {
    return (
        <footer className="border-t border-border/50 bg-muted/20">
            <div className="container max-w-screen-xl py-14 px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-sm">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <span className="font-bold text-lg tracking-tight">NEXUS</span>
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                            The intelligent event aggregator for college students. Never miss an opportunity again.
                        </p>
                    </div>

                    {/* Product */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground/70">Product</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/events" className="text-muted-foreground hover:text-foreground transition-colors">Events</Link></li>
                            <li><Link href="/team-finder" className="text-muted-foreground hover:text-foreground transition-colors">Squad Up</Link></li>
                            <li><Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link></li>
                            <li><Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">Admin Panel</Link></li>
                        </ul>
                    </div>

                    {/* Features */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground/70">Features</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>AI LinkedIn Generator</li>
                            <li>Smart Aggregation</li>
                            <li>Team Finder</li>
                            <li>Career Analytics</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Nexus. Built for MCA Placements.
                    </p>
                    <p className="text-xs text-muted-foreground/50">
                        Designed with ❤️ using Next.js, Prisma & PostgreSQL
                    </p>
                </div>
            </div>
        </footer>
    )
}

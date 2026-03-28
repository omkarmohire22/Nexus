"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { ModeToggle } from "@/components/mode-toggle"
import { Sparkles, Menu, Calendar, Users, LayoutDashboard, ShieldCheck, LogOut, User as UserIcon, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export default function Header() {
    const pathname = usePathname()
    const { data: session, status } = useSession()
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navItems = [
        { name: "Events", href: "/events", icon: Calendar, public: true },
        { name: "Squad Up", href: "/team-finder", icon: Users, public: false },
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, public: false, roles: ["STUDENT"] },
        { name: "College", href: "/college", icon: GraduationCap, roles: ["COLLEGE_ADMIN"] },
        { name: "Admin", href: "/admin", icon: ShieldCheck, roles: ["SUPER_ADMIN"] },
    ]

    const filteredNavItems = navItems.filter(item => {
        if (item.public) return true
        if (status !== "authenticated") return false
        if (item.roles && !item.roles.includes(session?.user?.role || "")) return false
        return true
    })

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                scrolled
                    ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm"
                    : "bg-background/50 backdrop-blur-sm border-b border-transparent"
            )}
        >
            <div className="container max-w-screen-xl">
                {/* 3-column grid: Logo | Nav | Actions — nav is always centered */}
                <div className="grid grid-cols-[1fr_auto_1fr] h-16 items-center">

                    {/* Left — Logo */}
                    <div className="flex items-center justify-start">
                        <Link className="flex items-center gap-2.5 group" href="/">
                            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-all duration-300 group-hover:scale-105">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <span className="font-bold text-xl tracking-tight hidden sm:inline-block">
                                NEXUS
                            </span>
                            <span className="font-bold text-xl tracking-tight sm:hidden">
                                N
                            </span>
                        </Link>
                    </div>

                    {/* Center — Desktop Navigation Pill */}
                    <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-muted/50 backdrop-blur-sm px-1.5 py-1 shadow-sm">
                        {filteredNavItems.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap",
                                        isActive
                                            ? "bg-background text-foreground shadow-sm"
                                            : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                                    )}
                                >
                                    <item.icon className="h-3.5 w-3.5" />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Right — Actions */}
                    <div className="flex items-center justify-end gap-2">
                        <ModeToggle />

                        {status === "loading" ? (
                            <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
                        ) : status === "authenticated" ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                        <Avatar className="h-9 w-9 border border-border/50">
                                            <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                                            <AvatarFallback>{session.user?.name?.substring(0, 2).toUpperCase() || "U"}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{session.user?.name}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {session.user?.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard">
                                            <LayoutDashboard className="mr-2 h-4 w-4" />
                                            Dashboard
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard?tab=profile">
                                            <UserIcon className="mr-2 h-4 w-4" />
                                            Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    {session.user?.role === "ADMIN" && (
                                        <DropdownMenuItem asChild>
                                            <Link href="/admin">
                                                <ShieldCheck className="mr-2 h-4 w-4" />
                                                Admin Panel
                                            </Link>
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })} className="text-red-600 focus:text-red-600 focus:bg-red-100 dark:focus:bg-red-900/30">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button asChild variant="default" size="sm" className="hidden sm:flex rounded-full px-6">
                                <Link href="/login">
                                    Sign In
                                </Link>
                            </Button>
                        )}

                        {/* Mobile Menu */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden shrink-0 rounded-full">
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[360px]">
                                <SheetHeader>
                                    <SheetTitle>
                                        <Link href="/" className="flex items-center gap-2.5">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/25">
                                                <Sparkles className="h-4 w-4 text-white" />
                                            </div>
                                            <span className="font-bold text-xl tracking-tight">NEXUS</span>
                                        </Link>
                                    </SheetTitle>
                                </SheetHeader>
                                <nav className="flex flex-col gap-1 mt-8 px-2">
                                    {filteredNavItems.map((item) => {
                                        const isActive = pathname === item.href
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={cn(
                                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-all duration-200",
                                                    isActive
                                                        ? "bg-violet-600/10 text-violet-600 dark:text-violet-400"
                                                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                                )}
                                            >
                                                <item.icon className={cn("h-5 w-5", isActive && "text-violet-600 dark:text-violet-400")} />
                                                {item.name}
                                            </Link>
                                        )
                                    })}
                                    {status === "unauthenticated" && (
                                        <Link
                                            href="/login"
                                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 mt-4 border-t pt-4"
                                        >
                                            <UserIcon className="h-5 w-5" />
                                            Sign In
                                        </Link>
                                    )}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    )
}

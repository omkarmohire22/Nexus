
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isProtected = req.nextUrl.pathname.startsWith("/dashboard") || req.nextUrl.pathname.startsWith("/team-finder")
    const isAdmin = req.nextUrl.pathname.startsWith("/admin")
    const isLogin = req.nextUrl.pathname.startsWith("/login")

    if (isAdmin && req.auth?.user?.role !== "SUPER_ADMIN") {
        // If not super admin, redirect to home or dashboard
        return NextResponse.redirect(new URL("/", req.url))
    }

    if ((isProtected || isAdmin) && !req.auth) {
        // Redirect to login if accessing protected route without session
        return NextResponse.redirect(new URL("/login", req.url))
    }

    if (isLogin && req.auth) {
        // If already logged in, redirect to dashboard
        return NextResponse.redirect(new URL("/dashboard", req.url))
    }
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}

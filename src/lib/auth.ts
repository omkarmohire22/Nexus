
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(db) as any,
    session: { strategy: "jwt" },
    providers: [
        Credentials({
            name: "Demo Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            authorize: async (credentials) => {
                console.log("Login attempt for:", credentials?.email)

                if (!credentials?.email || !credentials?.password) {
                    console.log("Missing credentials")
                    return null
                }

                const email = credentials.email as string
                const password = credentials.password as string

                try {
                    // 1. Student Demo Account
                    if (email === "student@nexus.com" && password === "password") {
                        console.log("Checking student account...")
                        let user = await db.user.findUnique({ where: { email } })
                        if (!user) {
                            console.log("Creating new student user...")
                            user = await db.user.create({
                                data: {
                                    email,
                                    name: "Rahul Kumar",
                                    role: "STUDENT",
                                    collegeName: "NMIMS Mumbai",
                                    year: 2,
                                    image: "https://avatar.vercel.sh/rahul"
                                }
                            })
                        }
                        console.log("Student login successful")
                        return user
                    }

                    // 2. College Admin Demo Account
                    if (email === "college@nexus.com" && password === "password") {
                        console.log("Checking college account...")
                        let user = await db.user.findUnique({ where: { email } })
                        if (!user) {
                            console.log("Creating new college admin...")
                            const college = await db.college.upsert({
                                where: { id: "nmims-mumbai" },
                                update: {},
                                create: {
                                    id: "nmims-mumbai",
                                    name: "NMIMS Mumbai",
                                    fullName: "Narsee Monjee Institute of Management Studies",
                                    city: "Mumbai",
                                    isVerified: true,
                                    autoApprove: true,
                                }
                            })

                            user = await db.user.create({
                                data: {
                                    email,
                                    name: "NMIMS Admin",
                                    role: "COLLEGE_ADMIN",
                                    collegeId: college.id,
                                    image: "https://avatar.vercel.sh/college"
                                }
                            })
                        }
                        console.log("College admin login successful")
                        return user
                    }

                    // 3. Super Admin Demo Account
                    if (email === "admin@nexus.com" && password === "password") {
                        console.log("Checking super admin account...")
                        let user = await db.user.findUnique({ where: { email } })
                        if (!user) {
                            console.log("Creating new super admin...")
                            user = await db.user.create({
                                data: {
                                    email,
                                    name: "Platform Admin",
                                    role: "SUPER_ADMIN",
                                    image: "https://avatar.vercel.sh/admin"
                                }
                            })
                        }
                        console.log("Super admin login successful")
                        return user
                    }
                } catch (dbError) {
                    console.error("Database error during authorize:", dbError)
                    return null
                }

                console.log("Invalid credentials attempt")
                return null
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role
                token.collegeName = (user as any).collegeName
                token.year = (user as any).year
                token.collegeId = (user as any).collegeId
            }
            return token
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.role = token.role as any
                session.user.collegeName = token.collegeName as any
                session.user.year = token.year as any
                session.user.collegeId = token.collegeId as any
            }
            return session
        }
    },
    pages: {
        signIn: '/login', // Custom login page
    }
})

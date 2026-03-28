import { db } from "@/lib/db"
import { auth } from "./auth"

export interface Event {
    id: string
    title: string
    description: string
    date: string
    deadline: string
    location?: string | null
    mode: "ONLINE" | "OFFLINE" | "HYBRID"
    url: string
    source: string
    category: string
    tags: string[]
    image?: string | null
    prize?: string | null
    stipend?: string | null
    isSaved?: boolean
    isApplied?: boolean
}

export async function getEvents(): Promise<Event[]> {
    const session = await auth()
    const userEmail = session?.user?.email

    try {
        const events = await db.event.findMany({
            where: { status: "APPROVED" },
            orderBy: { date: 'asc' },
            include: {
                college: {
                    select: { name: true }
                }
            }
        })

        let userRegistrations: any[] = []
        if (userEmail) {
            const user = await db.user.findUnique({
                where: { email: userEmail },
                include: { registrations: true }
            })
            userRegistrations = user?.registrations || []
        }

        if (events.length === 0 && !userEmail) {
            // If no events in DB and no user, return MOCK
            return MOCK_EVENTS.map(e => ({ ...e, tags: e.tags as string[] })) as any[]
        }

        return (events.length > 0 ? events : MOCK_EVENTS as any[]).map(e => {
            const reg = userRegistrations.find(r => r.eventId === e.id)
            return {
                ...e,
                mode: e.mode as any,
                date: e.date instanceof Date ? e.date.toISOString() : e.date,
                deadline: e.deadline instanceof Date ? e.deadline.toISOString() : e.deadline,
                tags: typeof e.tags === 'string' ? JSON.parse(e.tags) : (e.tags || []),
                isSaved: reg?.status === "SAVED",
                isApplied: reg?.status === "APPLIED",
            }
        });
    } catch (error) {
        console.error("Error fetching events:", error)
        return MOCK_EVENTS.map(e => ({ ...e, tags: e.tags as string[] })) as any[]
    }
}

export async function getEventById(id: string): Promise<Event | null> {
    try {
        const event = await db.event.findUnique({
            where: { id },
            include: { college: true }
        })

        if (!event) return null;

        return {
            ...event,
            mode: event.mode as any,
            date: event.date.toISOString(),
            deadline: event.deadline.toISOString(),
            tags: typeof event.tags === 'string' ? JSON.parse(event.tags) : (event.tags || []),
        };
    } catch (error) {
        return null;
    }
}

export const MOCK_EVENTS = [
    {
        id: "1",
        title: "Flipkart Grid 5.0 - Robotics Challenge",
        description: "Join India's biggest engineering challenge with real-world problems. Prizes worth ₹1,00,000.",
        date: "2026-03-15T09:00:00Z",
        deadline: "2026-03-01T23:59:59Z",
        location: "Online / Bangalore",
        mode: "HYBRID",
        url: "https://unstop.com",
        source: "UNSTOP",
        category: "HACKATHON",
        tags: ["Robotics", "Engineering", "Python"],
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: "2",
        title: "Google Summer of Code 2026",
        description: "Open source mentorship program by Google. Stipend worth $2,00,000+ for Indian students.",
        date: "2026-05-01T00:00:00Z",
        deadline: "2026-04-15T23:59:59Z",
        location: "Online",
        mode: "ONLINE",
        url: "https://gsoc.google.com",
        source: "LINKEDIN",
        category: "INTERNSHIP",
        tags: ["Open Source", "C++", "Python"],
        image: "https://images.unsplash.com/photo-1572044162444-ad6021194360?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: "3",
        title: "NMIMS TechFest - Code Odyssey",
        description: "The flagship hackathon of NMIMS Mumbai. Exclusive for Mumbai students.",
        date: "2026-02-28T10:00:00Z",
        deadline: "2026-02-20T23:59:59Z",
        location: "NMIMS, Mumbai",
        mode: "OFFLINE",
        url: "#",
        source: "COLLEGE",
        category: "FEST",
        tags: ["Hackathon", "Mumbai", "Networking"],
        image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: "4",
        title: "AWS Cloud Practitioner Workshop",
        description: "Intensive 2-day workshop to get you ready for the AWS Cloud Practitioner certification.",
        date: "2026-03-10T10:00:00Z",
        deadline: "2026-03-05T23:59:59Z",
        location: "Online",
        mode: "ONLINE",
        url: "https://aws.amazon.com",
        source: "DEVFOLIO",
        category: "WORKSHOP",
        tags: ["Cloud", "AWS", "Certification"],
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: "5",
        title: "TCS iON National Qualifier Test",
        description: "The gateway to top IT jobs in India. Register now for the 2026 batch.",
        date: "2026-04-20T09:00:00Z",
        deadline: "2026-04-01T23:59:59Z",
        location: "Multiple Centers",
        mode: "OFFLINE",
        url: "https://learning.tcsionhub.in/hub/national-qualifier-test/",
        source: "UNSTOP",
        category: "INTERNSHIP",
        tags: ["Placement", "IT", "Aptitude"],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
    }
];

'use server'

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

interface GeneratePostState {
    message: string
    content?: string
    error?: string
}

export async function generateLinkedInPost(prevState: GeneratePostState, formData: FormData): Promise<GeneratePostState> {
    // Simulate delay for "AI thinking"
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const eventType = formData.get('eventType') as string;
    const tone = formData.get('tone') as string;

    let content = "";

    if (eventType === 'hackathon-win') {
        if (tone === 'enthusiastic') {
            content = `🚀 WE WON!! 🏆\n\nI'm absolutely buzzing to announce that our team just took home 1st Place at the Global AI Hackathon 2026! 🥇\n\n48 hours of sleepless nights, debugging nightmares, and pizza - but it was all worth it. We built "Nexus", an intelligent career aggregator that solves the chaos of student opportunities.\n\nHuge shoutout to my amazing teammates. We couldn't have without the mentorship from the judges.\n\n#Hackathon #Winner #AI #NextJS #CareerGrowth`;
        } else if (tone === 'humble') {
            content = `Grateful to share that our team was awarded 1st Place at the Global AI Hackathon. 🙏\n\nIt was a humbling experience competing against such talented developers. We learned so much about deploying scalable AI agents.\n\nThank you to the organizers for a fantastic event.\n\n#Learning #Growth #Hackathon #AI`;
        } else {
            content = `I am pleased to announce that my team achieved 1st Place at the Global AI Hackathon 2026.\n\nOur project, Nexus, utilizes advanced aggregation algorithms to streamline student career opportunities. This experience gave me deep insights into full-stack development and product management.\n\n#ProfessionalDevelopment #Achievement #SoftwareEngineering`;
        }
    } else if (eventType === 'internship-offer') {
        content = `I am thrilled to announce that I have accepted an offer to join Google as a Software Engineering Intern for Summer 2026! 🎉\n\nIt's been a dream of mine since I started coding. I can't wait to contribute and learn from the best in the industry.\n\nA big thank you to everyone who supported me during the interview process.\n\n#Google #Internship #NewBeginnings #SoftwareEngineering`;
    } else {
        content = `Just wrapped up an incredible workshop on React Server Components! ⚛️\n\nThe web development landscape is shifting fast, and I'm excited to apply these new patterns to my upcoming projects.\n\nAlways learning, always building.\n\n#React #NextJS #WebDev #ContinuousLearning`;
    }

    return {
        message: 'Post generated successfully!',
        content: content
    }
}

export async function toggleInterest(eventId: string) {
    const session = await auth()
    if (!session?.user?.email) {
        return { error: "You must be logged in to save events." }
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return { error: "User not found." }

    const existing = await db.registration.findUnique({
        where: {
            userId_eventId: {
                userId: user.id,
                eventId: eventId
            }
        }
    })

    if (existing) {
        await db.registration.delete({
            where: { id: existing.id }
        })
        revalidatePath("/events")
        return { success: true, action: "unpinned" }
    } else {
        await db.registration.create({
            data: {
                userId: user.id,
                eventId: eventId,
                status: "SAVED"
            }
        })
        revalidatePath("/events")
        return { success: true, action: "pinned" }
    }
}

export async function registerForEvent(eventId: string) {
    const session = await auth()
    if (!session?.user?.email) {
        return { error: "You must be logged in to register." }
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return { error: "User not found." }

    await db.registration.upsert({
        where: {
            userId_eventId: {
                userId: user.id,
                eventId: eventId
            }
        },
        update: {
            status: "APPLIED"
        },
        create: {
            userId: user.id,
            eventId: eventId,
            status: "APPLIED"
        }
    })

    revalidatePath("/dashboard")
    revalidatePath("/events")
    return { success: true }
}

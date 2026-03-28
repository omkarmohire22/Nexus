import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { eventType, tone, takeaways } = body;

        // --- PROMPT ENGINEERING ---
        // In production, replace this section with a real API call:
        // const { GoogleGenerativeAI } = require("@google/generative-ai");
        // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        // const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        // const result = await model.generateContent(prompt);
        // const text = result.response.text();

        const prompt = buildPrompt(eventType, tone, takeaways);

        // Simulate AI response with pre-built templates
        const content = getSimulatedResponse(eventType, tone);

        return NextResponse.json({
            success: true,
            content,
            prompt, // Exposing the prompt for educational/demo purpose
        });
    } catch {
        return NextResponse.json(
            { success: false, error: 'Failed to generate post' },
            { status: 500 }
        );
    }
}

function buildPrompt(eventType: string, tone: string, takeaways?: string): string {
    return `
You are a LinkedIn content strategist. Generate a viral LinkedIn post for a student.

CONTEXT:
- Event/Achievement: ${eventType}
- Tone: ${tone}
- Key Takeaways: ${takeaways || 'N/A'}

RULES:
1. Start with a hook (emoji + bold statement).
2. Use short paragraphs (2-3 lines max).
3. Include a personal reflection or lesson learned.
4. End with relevant hashtags (5-7).
5. Keep it under 200 words.
6. Make it feel authentic, not generic.
7. If the tone is "enthusiastic", use more emojis and exclamation marks.
8. If the tone is "humble", focus on gratitude and learning.
9. If the tone is "professional", focus on skills gained and career impact.

Generate the post now:
  `.trim();
}

function getSimulatedResponse(eventType: string, tone: string): string {
    const responses: Record<string, Record<string, string>> = {
        'hackathon-win': {
            professional: `I am pleased to announce that my team achieved 1st Place at the Global AI Hackathon 2026. 🏆

Our project, Nexus, leverages advanced AI aggregation to streamline student career opportunities — tackling a real pain point that affects millions of students daily.

This experience sharpened my skills in:
→ Full-stack development with Next.js 15 & TypeScript
→ Database design with PostgreSQL & Prisma ORM
→ Prompt engineering with Google Gemini

The biggest lesson? Shipping fast matters more than shipping perfect.

Grateful to the organizers, judges, and my incredible teammates who made this possible.

#SoftwareEngineering #Hackathon #AI #NextJS #FullStack #Innovation`,

            enthusiastic: `🚀 WE WON!! 1st PLACE!! 🏆🎉

I'm absolutely BUZZING to share that our team just crushed it at the Global AI Hackathon 2026!

48 hours. No sleep. Infinite coffee. ☕
And we built something we're genuinely proud of — "Nexus", an AI-powered career aggregator for students.

The energy, the problem-solving, the 3 AM breakthroughs... THIS is why I love tech! 💡

Massive shoutout to my teammates — couldn't have done it without you legends! 🙌

What a ride. On to the next one! 🔥

#Hackathon #Winner #AI #NextJS #CareerGrowth #BuildInPublic`,

            humble: `Grateful beyond words. 🙏

Our team was awarded 1st Place at the Global AI Hackathon this weekend, and I'm still processing it.

Going in, we had no expectations — just a genuine desire to solve a problem we personally faced: the chaos of finding student opportunities.

I learned more in 48 hours than I have in months of solo studying. The power of collaboration, real deadlines, and building under pressure is unmatched.

Thank you to every team that participated. The talent in that room was inspiring.

Still so much to learn. Still day one.

#Hackathon #Learning #Growth #Grateful #AI #Students`,
        },
        'internship-offer': {
            professional: `Excited to share that I've accepted a Software Engineering Internship at Google for Summer 2026. 🎯

This milestone is the result of months of deliberate practice:
→ 400+ DSA problems solved
→ 3 full-stack projects deployed
→ Consistent open-source contributions

The interview process taught me that technical skills get you in the door, but communication and problem-solving under pressure set you apart.

I'm looking forward to contributing to products that impact billions of users.

To everyone preparing for interviews — keep going. Consistency compounds.

#Google #Internship #SoftwareEngineering #CareerGrowth #DSA`,

            enthusiastic: `DREAM. COME. TRUE. 🎉🚀

I just accepted an internship offer from GOOGLE!! ❤️

From writing my first "Hello World" to getting the offer email — what a journey! 

I won't pretend the prep wasn't brutal. Hundreds of LeetCode problems, mock interviews at 6 AM, and moments of serious self-doubt.

But here we are! ✨

To everyone grinding right now — YOUR time is coming. Trust the process! 💪

Can't wait for this summer! 🫡

#Google #Internship #DreamBig #TechCareers #NeverGiveUp`,

            humble: `I'm honored to share that I'll be joining Google as a Software Engineering Intern this summer. 🙏

I don't take this for granted. I know many talented people who didn't make it this cycle — and that says more about how competitive the process is than about anyone's abilities.

I want to thank my mentors, friends, and family who supported me through the preparation. This isn't just my achievement.

Excited to learn, contribute, and grow. Still so much ahead.

#Google #Internship #Grateful #SoftwareEngineering`,
        },
        'workshop-attend': {
            professional: `Just completed an intensive workshop on React Server Components and Next.js 15 App Router. ⚛️

Key takeaways that changed my perspective:

1. Server Components aren't just about performance — they fundamentally change how we think about data fetching.
2. The "use server" directive enables a new pattern of form handling that eliminates most client-side state management.
3. Streaming and Suspense are not just nice-to-haves — they're essential for modern UX.

The web platform is evolving rapidly, and staying current is a competitive advantage.

Already applying these patterns to my current project.

#React #NextJS #WebDevelopment #ContinuousLearning #Frontend`,

            enthusiastic: `Just had my mind BLOWN at the React India Workshop! 🤯⚛️

React Server Components are the future and the future is NOW!

The way Next.js 15 handles data fetching, streaming, and caching is absolutely game-changing. I refactored a component live during the session and saw a 3x performance improvement! 🔥

The community is incredible — met so many passionate developers! 

If you're not learning RSC yet, you're already behind! 📚

#React #NextJS #Workshop #WebDev #Learning`,

            humble: `Attended a workshop on React Server Components today, and I'm reminded of how much I still need to learn. 📚

Every session revealed gaps in my understanding that I didn't even know existed. That's the beauty of structured learning — it shows you what you don't know.

Taking away three concrete action items to improve my current projects.

The learning never stops.

#React #WebDevelopment #AlwaysLearning #Frontend`,
        },
    };

    return responses[eventType]?.[tone] || responses['workshop-attend']['professional'];
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  Target,
  Sparkles,
  Search,
  Users,
  Award,
  ArrowRight,
  TrendingUp,
  Globe,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative flex flex-col justify-center items-center pt-20 pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        {/* Ambient background blobs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-br from-violet-500/20 via-indigo-500/15 to-purple-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-blue-500/15 via-cyan-500/10 to-transparent rounded-full blur-[100px]" />
          <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/15 via-pink-500/10 to-transparent rounded-full blur-[100px]" />
        </div>

        {/* Hero Grid Pattern */}
        <div className="absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="container relative z-10 text-center space-y-8 px-4 md:px-6 max-w-screen-xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 backdrop-blur-sm px-4 py-2 text-sm font-medium text-violet-700 dark:text-violet-300 shadow-sm mx-auto">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <Sparkles className="h-3 w-3" />
            </div>
            <span>Intelligent Event Aggregator for Students</span>
          </div>

          <div className="space-y-4 max-w-[900px] mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground">
              One platform for every
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-indigo-500 pb-2">
                hackathon, internship, and workshop.
              </span>
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground text-lg md:text-xl leading-relaxed">
              Tired of checking 50 platforms? We aggregate opportunities from Unstop, Devfolio, LinkedIn, and more.
              Get AI-powered LinkedIn posts and placement recommendations in one click.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="h-12 px-8 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/25 min-w-[180px] text-white">
              <Link href="/login" className="flex items-center gap-2">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 rounded-full border-border/60 backdrop-blur-sm min-w-[180px]">
              <Link href="/events" className="flex items-center gap-2">
                Explore Events <CalendarDays className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Social Proof / Trusted By */}
          <div className="pt-12 md:pt-16 opacity-70">
            <p className="text-sm font-medium text-muted-foreground mb-6">TRUSTED BY STUDENTS FROM</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 grayscale opacity-60">
              <div className="font-bold text-xl md:text-2xl tracking-tighter">BITS PILANI</div>
              <div className="font-bold text-xl md:text-2xl tracking-tighter">IIT DELHI</div>
              <div className="font-bold text-xl md:text-2xl tracking-tighter">VELLORE IT</div>
              <div className="font-bold text-xl md:text-2xl tracking-tighter">NIT TRICHY</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-muted/50 border-y border-border/50 py-10 md:py-16">
        <div className="container max-w-screen-xl px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">1,500+</div>
              <div className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Search className="h-3.5 w-3.5" /> Aggregated Events
              </div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">50,000+</div>
              <div className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> Active Students
              </div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">200+</div>
              <div className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Target className="h-3.5 w-3.5" /> Colleges Onboarded
              </div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">98%</div>
              <div className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Award className="h-3.5 w-3.5" /> Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 md:py-28 lg:py-32">
        <div className="container max-w-screen-xl px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">Everything you need to <span className="text-violet-600">scale your career.</span></h2>
            <p className="max-w-[800px] text-muted-foreground text-lg">
              We've built specialized tools to help you find, apply, and showcase your achievements in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 hover:shadow-xl transition-all duration-300">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-600">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Discovery</h3>
              <p className="text-muted-foreground leading-relaxed">
                Filter by interest, prize money, or location. Our engine scrapes the web 24/7 so you don't have to.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 hover:shadow-xl transition-all duration-300">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI Post Generator</h3>
              <p className="text-muted-foreground leading-relaxed">
                Won a hackathon? Generate a viral-worthy LinkedIn post with all the right tags and keywords automatically.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 hover:shadow-xl transition-all duration-300">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Resume Analyzer</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get scores on how well your resume matches specific opportunities. Know where to improve before applying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 md:py-32">
        <div className="container max-w-screen-xl px-4 md:px-6 mx-auto">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-indigo-700 px-8 py-20 text-center text-white shadow-2xl">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative z-10 space-y-6 max-w-[800px] mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to launch your career?</h2>
              <p className="text-indigo-100 text-lg md:text-xl">
                Join thousands of students who are already using our platform to discover and win opportunities.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild size="lg" variant="secondary" className="h-12 px-10 rounded-full font-bold shadow-lg min-w-[180px]">
                  <Link href="/login">Join Nexus</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="h-12 px-10 rounded-full text-white hover:bg-white/10 border border-white/20 min-w-[180px]">
                  <Link href="/events">Browse Events</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

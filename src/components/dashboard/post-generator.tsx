'use client'

import { useActionState } from 'react'
import { generateLinkedInPost } from '@/app/actions'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, Copy, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const initialState = {
    message: '',
    content: '',
}

export function PostGenerator() {
    const [state, formAction, isPending] = useActionState(generateLinkedInPost, initialState)

    const copyToClipboard = () => {
        if (state.content) {
            navigator.clipboard.writeText(state.content)
            alert("Post copied to clipboard!")
        }
    }

    return (
        <div className="grid gap-4 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Generate Post</CardTitle>
                    <CardDescription>
                        Select an event and let our AI create a viral LinkedIn post.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="event-select">Achievement / Event</Label>
                            <Select name="eventType" defaultValue="hackathon-win">
                                <SelectTrigger id="event-select">
                                    <SelectValue placeholder="Select event" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="hackathon-win">Won Global AI Hackathon (1st Place)</SelectItem>
                                    <SelectItem value="internship-offer">Internship Offer at Google</SelectItem>
                                    <SelectItem value="workshop-attend">Attended React Workshop</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tone">Tone</Label>
                            <Select name="tone" defaultValue="professional">
                                <SelectTrigger id="tone">
                                    <SelectValue placeholder="Select tone" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="professional">Professional & Grateful</SelectItem>
                                    <SelectItem value="enthusiastic">Enthusiastic & Hype</SelectItem>
                                    <SelectItem value="humble">Humble & Reflective</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="key-takeaways">Key Takeaways (Optional)</Label>
                            <Textarea
                                name="takeaways"
                                id="key-takeaways"
                                placeholder="e.g. Learned about Transformers, met amazing people..."
                                className="resize-none"
                            />
                        </div>

                        <Button className="w-full" disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" /> Generate with AI
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card className="flex flex-col h-full">
                <CardHeader>
                    <CardTitle>Preview</CardTitle>
                    <CardDescription>
                        Your generated content will appear here. Edit before posting.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                    <div className="relative flex-1 rounded-md border bg-muted/50 p-4 min-h-[200px]">
                        <AnimatePresence mode="wait">
                            {isPending ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex items-center justify-center"
                                >
                                    <div className="text-center space-y-2">
                                        <Sparkles className="h-8 w-8 text-primary animate-bounce mx-auto" />
                                        <p className="text-sm text-muted-foreground animate-pulse">Analyzing event details...</p>
                                    </div>
                                </motion.div>
                            ) : state.content ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="whitespace-pre-wrap text-sm"
                                >
                                    {state.content}
                                </motion.div>
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
                                    Select options and click Generate to see the magic.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </CardContent>
                <CardContent className="pt-0">
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={copyToClipboard}
                        disabled={!state.content || isPending}
                    >
                        <Copy className="mr-2 h-4 w-4" /> Copy to Clipboard
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

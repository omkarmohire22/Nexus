
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Briefcase } from "lucide-react"

export function Profile() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your public profile details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <Button variant="outline">Change Avatar</Button>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" defaultValue="john.doe@example.com" disabled />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Input id="bio" defaultValue="Full Stack Developer | AI Enthusiast" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Skills & Interests</CardTitle>
                        <CardDescription>This helps us recommend the right events for you.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            {["Next.js", "React", "TypeScript", "PostgreSQL", "AI Agents", "Solidity"].map((skill) => (
                                <Badge key={skill} variant="secondary">{skill}</Badge>
                            ))}
                            <Badge variant="outline" className="cursor-pointer border-dashed">+ Add Skill</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Connected Accounts</CardTitle>
                        <CardDescription>Sync your achievements automatically.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Github className="h-5 w-5" />
                                <span>GitHub</span>
                            </div>
                            <Button variant="outline" size="sm" className="text-green-500 border-green-500/20 hover:text-green-600 hover:bg-green-500/10">Connected</Button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Linkedin className="h-5 w-5 text-blue-600" />
                                <span>LinkedIn</span>
                            </div>
                            <Button variant="outline" size="sm" className="text-green-500 border-green-500/20 hover:text-green-600 hover:bg-green-500/10">Connected</Button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-purple-600" />
                                <span>Unstop / Devfolio</span>
                            </div>
                            <Button variant="outline" size="sm">Connect</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

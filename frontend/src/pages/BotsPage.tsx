import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
    Bot,
    Plus,
    Settings,
    Clock,
    MessageSquare,
    Share2,
    PenTool,
    Trash2,
    Linkedin,
    Twitter,
    Github,
    Globe
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface BotType {
    id: string
    name: string
    description: string
    icon: React.ElementType
    color: string
    status: 'active' | 'inactive'
    lastRun: string
    type: 'automation' | 'content' | 'engagement'
    platform: 'linkedin' | 'twitter' | 'github' | 'multi'
    account: string
}

const initialBots: BotType[] = [
    {
        id: '1',
        name: 'Daily Post',
        description: 'Automatically posts daily content at optimal times based on audience activity.',
        icon: Clock,
        color: 'text-accent',
        status: 'active',
        lastRun: '2 hours ago',
        type: 'automation',
        platform: 'linkedin',
        account: 'Danush Tom'
    },
    {
        id: '2',
        name: 'Cross-Poster',
        description: 'Repurposes and shares content across LinkedIn, Twitter, and other connected platforms.',
        icon: Share2,
        color: 'text-blue-500',
        status: 'active',
        lastRun: '1 hour ago',
        type: 'automation',
        platform: 'multi',
        account: 'All Accounts'
    },
    {
        id: '3',
        name: 'Engagement Bot',
        description: 'Suggests smart replies to comments and engages with key accounts in your niche.',
        icon: MessageSquare,
        color: 'text-purple-500',
        status: 'inactive',
        lastRun: 'Yesterday',
        type: 'engagement',
        platform: 'linkedin',
        account: 'Danush Tom'
    },
    {
        id: '4',
        name: 'Content AI',
        description: 'Generates content ideas and drafts based on trending topics and your personal brand voice.',
        icon: PenTool,
        color: 'text-orange-500',
        status: 'inactive',
        lastRun: '3 days ago',
        type: 'content',
        platform: 'twitter',
        account: '@danushtom'
    }
]

export default function BotsPage() {
    const [bots, setBots] = useState<BotType[]>(initialBots)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [newBot, setNewBot] = useState({ name: '', description: '' })
    const navigate = useNavigate()

    const toggleBotStatus = (id: string) => {
        setBots(bots.map(bot =>
            bot.id === id
                ? { ...bot, status: bot.status === 'active' ? 'inactive' : 'active' }
                : bot
        ))
    }

    const handleCreateBot = () => {
        const bot: BotType = {
            id: Math.random().toString(36).substr(2, 9),
            name: newBot.name,
            description: newBot.description,
            icon: Bot,
            color: 'text-green-500',
            status: 'inactive',
            lastRun: 'Never',
            type: 'automation',
            platform: 'linkedin',
            account: 'Pending Setup'
        }
        setBots([...bots, bot])
        setIsCreateOpen(false)
        setNewBot({ name: '', description: '' })
    }

    const getPlatformIcon = (platform: string) => {
        switch (platform) {
            case 'linkedin': return Linkedin
            case 'twitter': return Twitter
            case 'github': return Github
            default: return Globe
        }
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Bot Management</h1>
                    <p className="text-muted-foreground mt-1">Configure and monitor your automation agents.</p>
                </div>

                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-soft hover:shadow-lg transition-all">
                            <Plus className="h-4 w-4" />
                            Create Custom Bot
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Create Custom Bot</DialogTitle>
                            <DialogDescription>
                                Define a new automation agent. You can configure specific triggers and actions later.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Bot Name</Label>
                                <Input
                                    id="name"
                                    placeholder="e.g., Lead Generator"
                                    value={newBot.name}
                                    onChange={(e) => setNewBot({ ...newBot, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="What does this bot do?"
                                    value={newBot.description}
                                    onChange={(e) => setNewBot({ ...newBot, description: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                            <Button onClick={handleCreateBot} disabled={!newBot.name}>Create Bot</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Bots Grid */}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {bots.map((bot) => {
                    const PlatformIcon = getPlatformIcon(bot.platform)
                    return (
                        <Card key={bot.id} className="group border-none shadow-card hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                                <div className="flex items-center gap-3">
                                    <div className={cn("h-10 w-10 rounded-lg bg-background flex items-center justify-center shadow-sm", bot.color)}>
                                        <bot.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-base font-semibold">{bot.name}</CardTitle>
                                        <Badge variant="outline" className="mt-1 text-[10px] font-normal h-5">
                                            {bot.type}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Switch
                                        checked={bot.status === 'active'}
                                        onCheckedChange={() => toggleBotStatus(bot.id)}
                                    />
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <p className="text-sm text-muted-foreground line-clamp-2 h-10">
                                    {bot.description}
                                </p>

                                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 p-2 rounded-md">
                                    <PlatformIcon className="h-3.5 w-3.5" />
                                    <span className="font-medium text-foreground">{bot.account}</span>
                                </div>

                                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                                    <div className="flex items-center gap-1.5">
                                        <div className={cn("h-2 w-2 rounded-full", bot.status === 'active' ? "bg-green-500 animate-pulse" : "bg-gray-300")} />
                                        {bot.status === 'active' ? 'Running' : 'Paused'}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        Last run: {bot.lastRun}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="pt-0 gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full gap-2 hover:bg-black hover:text-white transition-colors"
                                    onClick={() => navigate(`/bots/${bot.id}`)}
                                >
                                    <Settings className="h-3.5 w-3.5" />
                                    Configure
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    )
                })}

                {/* Add New Card Placeholder */}
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-muted-foreground/20 bg-muted/5 p-8 text-muted-foreground transition-all hover:bg-muted/10 hover:border-accent/50 hover:text-accent"
                >
                    <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center shadow-sm">
                        <Plus className="h-6 w-6" />
                    </div>
                    <div className="text-center">
                        <h3 className="font-semibold">Create New Bot</h3>
                        <p className="text-sm mt-1">Custom automation workflow</p>
                    </div>
                </button>
            </div>
        </div>
    )
}

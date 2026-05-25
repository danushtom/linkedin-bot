import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    Calendar,
    Linkedin,
    Users,
    BarChart3,
    Bot,
    Eye,
    Heart,
    MessageSquare,
    ArrowUpRight,
    ArrowDownRight,
    MoreVertical,
    Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
    { name: 'Mon', impressions: 2400, engagement: 1400 },
    { name: 'Tue', impressions: 1398, engagement: 2210 },
    { name: 'Wed', impressions: 9800, engagement: 2290 },
    { name: 'Thu', impressions: 3908, engagement: 2000 },
    { name: 'Fri', impressions: 4800, engagement: 2181 },
    { name: 'Sat', impressions: 3800, engagement: 2500 },
    { name: 'Sun', impressions: 4300, engagement: 2100 },
]

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">Commander</span></h1>
                    <p className="text-muted-foreground mt-1">Your social orbit is looking healthy. Here's what's happening.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2">
                        <Calendar className="h-4 w-4" />
                        Schedule Post
                    </Button>
                    <Button className="gap-2 shadow-soft hover:shadow-lg transition-all">
                        <Plus className="h-4 w-4" />
                        Create Post
                    </Button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-none shadow-card bg-white dark:bg-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Impressions</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                            <Eye className="h-4 w-4 text-blue-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">24.5K</div>
                        <div className="flex items-center text-xs mt-1 text-green-500 font-medium">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            +12.5% <span className="text-muted-foreground ml-1 font-normal">vs last week</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-card bg-white dark:bg-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Engagement Rate</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center">
                            <Heart className="h-4 w-4 text-purple-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">4.2%</div>
                        <div className="flex items-center text-xs mt-1 text-red-500 font-medium">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            -2.1% <span className="text-muted-foreground ml-1 font-normal">vs last week</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-card bg-white dark:bg-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">New Followers</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                            <Users className="h-4 w-4 text-green-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">342</div>
                        <div className="flex items-center text-xs mt-1 text-green-500 font-medium">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            +8.3% <span className="text-muted-foreground ml-1 font-normal">vs last week</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-card bg-white dark:bg-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Comments</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                            <MessageSquare className="h-4 w-4 text-orange-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">156</div>
                        <div className="flex items-center text-xs mt-1 text-green-500 font-medium">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            +24.7% <span className="text-muted-foreground ml-1 font-normal">vs last week</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts & Upcoming Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Chart */}
                <Card className="lg:col-span-2 border-none shadow-card">
                    <CardHeader>
                        <CardTitle>Weekly Activity</CardTitle>
                        <p className="text-sm text-muted-foreground">Impressions & engagement overview</p>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            borderColor: 'hsl(var(--border))',
                                            borderRadius: 'var(--radius)',
                                            boxShadow: 'var(--shadow-card)'
                                        }}
                                    />
                                    <Area type="monotone" dataKey="impressions" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorImpressions)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="engagement" stroke="#8884d8" fillOpacity={1} fill="url(#colorEngagement)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Posts */}
                <Card className="border-none shadow-card">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Upcoming Posts</CardTitle>
                        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">View All</Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            {
                                text: "Just shipped a new feature that reduces API latency by 40%!",
                                date: "Today, 2:00 PM",
                                platform: "linkedin",
                                status: "scheduled"
                            },
                            {
                                text: "Hot take: The best code is the code you don't write. Thoughts?",
                                date: "Today, 4:30 PM",
                                platform: "twitter",
                                status: "scheduled"
                            },
                            {
                                text: "Day 12/30 of system design patterns: Today we're diving into Event Sourcing...",
                                date: "Tomorrow, 9:00 AM",
                                platform: "linkedin",
                                status: "draft"
                            }
                        ].map((post, i) => (
                            <div key={i} className="group flex gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                                <div className={cn(
                                    "h-10 w-10 rounded-full flex items-center justify-center shrink-0",
                                    post.platform === 'linkedin' ? "bg-blue-100 text-blue-600 dark:bg-blue-900/20" : "bg-sky-100 text-sky-500 dark:bg-sky-900/20"
                                )}>
                                    <Linkedin className="h-5 w-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium leading-snug line-clamp-2 mb-1.5">
                                        {post.text}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground">{post.date}</span>
                                        <Badge variant={post.status === 'scheduled' ? 'secondary' : 'outline'} className="text-[10px] h-5 px-1.5">
                                            {post.status}
                                        </Badge>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Active Bots */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-semibold">Active Bots</h2>
                        <p className="text-sm text-muted-foreground">Manage your automation workflows</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Plus className="h-4 w-4" /> Add Bot
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-start gap-4 p-4 rounded-xl border bg-white dark:bg-gray-800 hover:shadow-md transition-shadow">
                        <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                            <Calendar className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="font-medium">Daily Post</h3>
                                <div className="h-5 w-9 bg-accent rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 h-3 w-3 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">Automatically posts daily content at optimal times</p>
                            <div className="text-xs text-muted-foreground">Last run: 2 hours ago</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl border bg-white dark:bg-gray-800 hover:shadow-md transition-shadow">
                        <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <Bot className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="font-medium">Cross-Poster</h3>
                                <div className="h-5 w-9 bg-blue-500 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 h-3 w-3 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">Repurposes content across platforms</p>
                            <div className="text-xs text-muted-foreground">Last run: 1 hour ago</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

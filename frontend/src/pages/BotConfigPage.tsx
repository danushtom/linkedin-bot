import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
    ArrowLeft,
    Save,
    Play,
    Clock,
    Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BotConfigPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [isSaving, setIsSaving] = useState(false)

    // Mock data - in a real app, fetch based on ID
    const [config, setConfig] = useState({
        name: 'Daily Post',
        status: true,
        platform: 'linkedin',
        schedule: {
            frequency: 'daily',
            mode: 'smart', // smart or fixed
            time: '09:00',
            days: ['mon', 'tue', 'wed', 'thu', 'fri']
        },
        content: {
            source: 'ai-generated',
            topics: 'tech, ai, coding, startup',
            tone: 'professional'
        },
        optimization: {
            audienceAnalysis: true,
            autoHashtags: true
        }
    })

    const handleSave = () => {
        setIsSaving(true)
        setTimeout(() => setIsSaving(false), 1000)
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/bots')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                            {config.name}
                            <div className={cn("text-xs px-2 py-0.5 rounded-full border", config.status ? "bg-green-500/10 text-green-600 border-green-200" : "bg-gray-100 text-gray-500 border-gray-200")}>
                                {config.status ? 'Active' : 'Inactive'}
                            </div>
                        </h1>
                        <p className="text-muted-foreground mt-1">Configure automation settings and schedule.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="gap-2">
                        <Play className="h-4 w-4" />
                        Run Now
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                        {isSaving ? <span className="animate-spin">⏳</span> : <Save className="h-4 w-4" />}
                        Save Changes
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="settings" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                    <TabsTrigger value="schedule">Schedule</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>

                {/* Settings Tab */}
                <TabsContent value="settings" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>General Configuration</CardTitle>
                            <CardDescription>Basic settings for your automation bot.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Bot Name</Label>
                                    <Input value={config.name} onChange={(e) => setConfig({ ...config, name: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Platform</Label>
                                    <Select defaultValue={config.platform}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select platform" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="linkedin">LinkedIn</SelectItem>
                                            <SelectItem value="twitter">Twitter / X</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Content Source</Label>
                                <Select defaultValue={config.content.source} onValueChange={(v: string) => setConfig({ ...config, content: { ...config.content, source: v } })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select source" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ai-generated">AI Generated</SelectItem>
                                        <SelectItem value="rss-feed">RSS Feed</SelectItem>
                                        <SelectItem value="manual-queue">Manual Queue</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Content Topics</Label>
                                <Textarea
                                    value={config.content.topics}
                                    onChange={(e) => setConfig({ ...config, content: { ...config.content, topics: e.target.value } })}
                                    placeholder="Enter topics separated by commas..."
                                    className="h-24"
                                />
                                <p className="text-xs text-muted-foreground">The bot will generate content based on these topics.</p>
                            </div>

                            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Audience Analysis</Label>
                                    <p className="text-sm text-muted-foreground">Optimize content based on audience engagement patterns.</p>
                                </div>
                                <Switch
                                    checked={config.optimization.audienceAnalysis}
                                    onCheckedChange={(c) => setConfig({ ...config, optimization: { ...config.optimization, audienceAnalysis: c } })}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Schedule Tab */}
                <TabsContent value="schedule" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Posting Schedule</CardTitle>
                            <CardDescription>Control when your bot publishes content.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="space-y-4">
                                <Label>Timing Strategy</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div
                                        className={cn(
                                            "p-4 rounded-lg border-2 cursor-pointer transition-all hover:border-accent",
                                            config.schedule.mode === 'smart' ? "border-accent bg-accent/5" : "border-muted"
                                        )}
                                        onClick={() => setConfig({ ...config, schedule: { ...config.schedule, mode: 'smart' } })}
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <Sparkles className="h-5 w-5 text-accent" />
                                            <span className="font-semibold">Smart Optimization</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            Automatically posts at peak engagement times based on your audience activity.
                                        </p>
                                    </div>

                                    <div
                                        className={cn(
                                            "p-4 rounded-lg border-2 cursor-pointer transition-all hover:border-accent",
                                            config.schedule.mode === 'fixed' ? "border-accent bg-accent/5" : "border-muted"
                                        )}
                                        onClick={() => setConfig({ ...config, schedule: { ...config.schedule, mode: 'fixed' } })}
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <Clock className="h-5 w-5 text-blue-500" />
                                            <span className="font-semibold">Fixed Time</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            Post at a specific time every day regardless of audience activity.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {config.schedule.mode === 'fixed' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                    <Label>Posting Time</Label>
                                    <Input type="time" value={config.schedule.time} className="w-40" />
                                </div>
                            )}

                            <div className="space-y-3">
                                <Label>Active Days</Label>
                                <div className="flex flex-wrap gap-2">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                                        <div
                                            key={day}
                                            className={cn(
                                                "h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors",
                                                config.schedule.days.includes(day.toLowerCase())
                                                    ? "bg-accent text-white"
                                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                            )}
                                        >
                                            {day.charAt(0)}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* History Tab */}
                <TabsContent value="history" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Activity Log</CardTitle>
                            <CardDescription>Recent actions performed by this bot.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {[
                                    { status: 'success', time: '2 hours ago', message: 'Posted "5 Tips for React Performance"' },
                                    { status: 'success', time: 'Yesterday', message: 'Posted "Why I love Tailwind CSS"' },
                                    { status: 'failed', time: '2 days ago', message: 'Failed to authenticate with LinkedIn' },
                                    { status: 'success', time: '3 days ago', message: 'Posted "The future of AI agents"' },
                                ].map((log, i) => (
                                    <div key={i} className="flex items-start gap-4 pb-6 border-b last:border-0 last:pb-0">
                                        <div className={cn(
                                            "mt-1 h-2 w-2 rounded-full",
                                            log.status === 'success' ? "bg-green-500" : "bg-red-500"
                                        )} />
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">{log.message}</p>
                                            <p className="text-xs text-muted-foreground">{log.time}</p>
                                        </div>
                                        {log.status === 'failed' && (
                                            <Button variant="ghost" size="sm" className="ml-auto text-red-500 hover:text-red-600 hover:bg-red-50">
                                                Retry
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Calendar,
  Linkedin,
  LayoutDashboard,
  Settings,
  BarChart3,
  Bot,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'
import DashboardPage from '@/pages/DashboardPage'
import BotsPage from '@/pages/BotsPage'
import BotConfigPage from '@/pages/BotConfigPage'

function SidebarLink({ to, icon: Icon, children }: { to: string, icon: any, children: React.ReactNode }) {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link to={to}>
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-3",
          isActive
            ? "bg-accent/10 text-accent hover:bg-accent/20 hover:text-accent"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Icon className="h-4 w-4" />
        {children}
      </Button>
    </Link>
  )
}

function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r bg-card/50 backdrop-blur-xl hidden md:flex flex-col fixed h-full z-50">
        <div className="p-6 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center text-white font-bold shadow-soft">
            D
          </div>
          <span className="text-xl font-bold tracking-tight">Dracara</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarLink to="/" icon={LayoutDashboard}>Dashboard</SidebarLink>
          <SidebarLink to="/calendar" icon={Calendar}>Calendar</SidebarLink>
          <SidebarLink to="/analytics" icon={BarChart3}>Analytics</SidebarLink>
          <SidebarLink to="/bots" icon={Bot}>Bots</SidebarLink>
          <SidebarLink to="/settings" icon={Settings}>Settings</SidebarLink>
        </nav>

        <div className="p-4 border-t">
          <div className="text-xs font-semibold text-muted-foreground mb-4 px-2">PLATFORMS</div>
          <div className="space-y-1">
            <Button variant="ghost" size="sm" className="w-full justify-between hover:bg-transparent px-2">
              <div className="flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-blue-600" />
                <span>LinkedIn</span>
              </div>
              <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8 overflow-y-auto">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/bots" element={<BotsPage />} />
          <Route path="/bots/:id" element={<BotConfigPage />} />
          <Route path="*" element={<div className="flex items-center justify-center h-full text-muted-foreground">Page under construction</div>} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  )
}

export default App

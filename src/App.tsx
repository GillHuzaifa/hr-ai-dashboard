import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { Dashboard } from './pages/Dashboard'
import { AgentWorkspace } from './pages/AgentWorkspace'
import { CandidateProfile } from './pages/CandidateProfile'
import { Analytics } from './pages/Analytics'
import type { Screen } from './types'

const PAGE_TITLES: Partial<Record<Screen, string>> = {
  dashboard: 'Dashboard',
  agents: 'AI Agent Workspace',
  jobs: 'Jobs',
  candidates: 'Candidates',
  interviews: 'Interviews',
  employees: 'Employees',
  analytics: 'Analytics',
  settings: 'Settings',
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 16 }}>
      <div style={{ width: 64, height: 64, borderRadius: 16, background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>◈</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: '#0F172A' }}>{title}</div>
      <div style={{ fontSize: 14, color: '#94A3B8' }}>Coming soon</div>
    </div>
  )
}

function TopBar({ screen, onLanding, onToggleSidebar }: { screen: Screen; onLanding: () => void; onToggleSidebar: () => void }) {
  const [search, setSearch] = useState('')

  return (
    <header className="h-[60px] bg-white border-b border-slate-200 flex items-center px-4 md:px-6 gap-3 md:gap-4 sticky top-0 z-40">
      <button 
        onClick={onToggleSidebar}
        className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg"
      >
        <span className="text-xl">☰</span>
      </button>

      <div className="text-[15px] font-bold text-slate-900 min-w-0 md:min-w-[180px] truncate">
        {PAGE_TITLES[screen] || screen}
      </div>

      {/* Search */}
      <div className="flex-1 max-w-[400px] relative hidden sm:block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[13px]">⌕</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search candidates, jobs..."
          className="w-full bg-slate-50 border border-slate-200 rounded-[10px] py-2 pl-8 pr-10 text-[13px] text-slate-900 outline-none font-sans"
        />
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-slate-100 rounded-[5px] px-1.5 py-[1px] text-[10px] text-slate-400 font-semibold">⌘K</span>
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        {/* Notification bell */}
        <button className="relative bg-transparent border-none cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
          <span className="text-[18px]">🔔</span>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600 border-2 border-white" />
        </button>

        {/* New job button */}
        <button className="hidden sm:flex bg-gradient-to-br from-blue-600 to-purple-600 text-white border-none rounded-[10px] px-3 md:px-4 py-2 text-[13px] font-semibold cursor-pointer items-center gap-1.5">
          <span className="text-[15px] leading-none">+</span> New Job
        </button>

        {/* Back to landing */}
        <button
          onClick={onLanding}
          className="text-[12px] text-slate-400 bg-transparent border border-slate-200 rounded-lg px-2 md:px-3 py-1.5 cursor-pointer hover:bg-slate-50 shrink-0"
        >
          ← <span className="hidden sm:inline">Landing</span>
        </button>
      </div>
    </header>
  )
}

import { ProductPage, PublicAgentsPage, PricingPage, BlogPage } from './pages/PublicPages'

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleNav = (s: Screen) => {
    setScreen(s)
    setIsSidebarOpen(false) // Close sidebar on mobile after nav
  }
  const toApp = () => setScreen('dashboard')

  if (screen === 'landing') return <Landing onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  if (screen === 'product') return <ProductPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  if (screen === 'public_agents') return <PublicAgentsPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  if (screen === 'pricing') return <PricingPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  if (screen === 'blog') return <BlogPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  if (screen === 'login') return <Login onBack={() => setScreen('landing')} onSuccess={toApp} onGoToSignup={() => setScreen('signup')} />
  if (screen === 'signup') return <Signup onBack={() => setScreen('landing')} onSuccess={toApp} onGoToLogin={() => setScreen('login')} />

  const isAgentScreen = screen === 'agents'

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar active={screen} onNav={handleNav} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main content */}
      <div className="md:ml-[220px] flex-1 flex flex-col min-h-screen w-full overflow-hidden">
        <TopBar screen={screen} onLanding={() => setScreen('landing')} onToggleSidebar={() => setIsSidebarOpen(true)} />
        <main className={`flex-1 ${isAgentScreen ? 'overflow-hidden' : 'overflow-auto'}`}>
          {screen === 'dashboard' && <Dashboard onNav={handleNav} />}
          {screen === 'agents' && <AgentWorkspace />}
          {screen === 'candidates' && <CandidateProfile />}
          {screen === 'analytics' && <Analytics />}
          {(screen === 'jobs' || screen === 'interviews' || screen === 'employees' || screen === 'settings') && (
            <PlaceholderPage title={PAGE_TITLES[screen] || screen} />
          )}
        </main>
      </div>
    </div>
  )
}

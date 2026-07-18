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

function TopBar({ screen, onLanding }: { screen: Screen; onLanding: () => void }) {
  const [search, setSearch] = useState('')

  return (
    <header style={{
      height: 60,
      background: '#fff',
      borderBottom: '1px solid #E2E8F0',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', minWidth: 180 }}>
        {PAGE_TITLES[screen] || screen}
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 400, position: 'relative' }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: 13 }}>⌕</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search candidates, jobs, employees…"
          style={{
            width: '100%',
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: 10,
            padding: '8px 12px 8px 32px',
            fontSize: 13,
            color: '#0F172A',
            outline: 'none',
            fontFamily: 'Inter, sans-serif',
          }}
        />
        <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: '#F1F5F9', borderRadius: 5, padding: '1px 6px', fontSize: 10, color: '#94A3B8', fontWeight: 600 }}>⌘K</span>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Notification bell */}
        <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 9 }}
          className="hover:bg-slate-100 transition-colors">
          <span style={{ fontSize: 18 }}>🔔</span>
          <span style={{
            position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: '50%',
            background: '#2563EB', border: '2px solid #fff',
          }} />
        </button>

        {/* New job button */}
        <button style={{
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          color: '#fff', border: 'none', borderRadius: 10,
          padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ fontSize: 15, lineHeight: 1 }}>+</span> New Job
        </button>

        {/* Back to landing */}
        <button
          onClick={onLanding}
          style={{ fontSize: 12, color: '#94A3B8', background: 'none', border: '1px solid #E2E8F0', borderRadius: 8, padding: '6px 12px', cursor: 'pointer' }}
        >
          ← Landing
        </button>
      </div>
    </header>
  )
}

import { ProductPage, PublicAgentsPage, PricingPage, BlogPage } from './pages/PublicPages'

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')

  const handleNav = (s: Screen) => setScreen(s)
  const toApp = () => setScreen('dashboard')

  if (screen === 'landing') {
    return <Landing onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  }

  if (screen === 'product') {
    return <ProductPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  }

  if (screen === 'public_agents') {
    return <PublicAgentsPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  }

  if (screen === 'pricing') {
    return <PricingPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  }

  if (screen === 'blog') {
    return <BlogPage onLogin={() => setScreen('login')} onSignup={() => setScreen('signup')} onNav={handleNav} />
  }

  if (screen === 'login') {
    return <Login onBack={() => setScreen('landing')} onSuccess={toApp} onGoToSignup={() => setScreen('signup')} />
  }

  if (screen === 'signup') {
    return <Signup onBack={() => setScreen('landing')} onSuccess={toApp} onGoToLogin={() => setScreen('login')} />
  }

  const isAgentScreen = screen === 'agents'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC', fontFamily: 'Inter, sans-serif' }}>
      <Sidebar active={screen} onNav={handleNav} />

      {/* Main content */}
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'hidden' }}>
        <TopBar screen={screen} onLanding={() => setScreen('landing')} />
        <main style={{ flex: 1, overflow: isAgentScreen ? 'hidden' : 'auto' }}>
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

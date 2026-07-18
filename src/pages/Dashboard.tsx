import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { Screen } from '../types'

const hiringData = [
  { week: 'W1 May', applications: 42, screened: 38, hired: 2 },
  { week: 'W2 May', applications: 65, screened: 58, hired: 3 },
  { week: 'W3 May', applications: 53, screened: 49, hired: 4 },
  { week: 'W4 May', applications: 78, screened: 71, hired: 5 },
  { week: 'W1 Jun', applications: 91, screened: 85, hired: 6 },
  { week: 'W2 Jun', applications: 84, screened: 80, hired: 7 },
  { week: 'W3 Jun', applications: 110, screened: 102, hired: 8 },
  { week: 'W4 Jun', applications: 127, screened: 119, hired: 9 },
]

const recommendations = [
  {
    type: 'shortlist',
    title: 'Shortlisted 12 candidates for Senior Frontend role',
    time: '2 min ago',
    icon: '◈',
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    type: 'schedule',
    title: 'Scheduled 5 interviews for next Monday–Tuesday',
    time: '18 min ago',
    icon: '◷',
    color: '#7C3AED',
    bg: '#F5F3FF',
  },
  {
    type: 'reject',
    title: 'Sent 27 rejection emails (Engineering batch)',
    time: '1 hr ago',
    icon: '◉',
    color: '#10B981',
    bg: '#ECFDF5',
  },
  {
    type: 'jd',
    title: 'Generated JD for ML Engineer (Staff-level)',
    time: '3 hr ago',
    icon: '✦',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
]

const upcomingInterviews = [
  { time: '9:00 AM', candidate: 'Leila Okonkwo', role: 'Sr. Frontend Engineer', interviewer: 'Marcus T.', type: 'Technical', color: '#2563EB' },
  { time: '10:30 AM', candidate: 'Rodrigo Peña', role: 'Product Designer', interviewer: 'Nina K.', type: 'Portfolio', color: '#7C3AED' },
  { time: '2:00 PM', candidate: 'James Fairfax', role: 'Head of Marketing', interviewer: 'CEO', type: 'Culture Fit', color: '#10B981' },
  { time: '4:00 PM', candidate: 'Amara Diallo', role: 'Backend Engineer', interviewer: 'Tech Panel', type: 'System Design', color: '#F59E0B' },
]

interface DashboardProps {
  onNav: (screen: Screen) => void
}

export function Dashboard({ onNav }: DashboardProps) {
  const userStr = localStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  const firstName = user?.name ? user.name.split(' ')[0] : 'Sarah'

  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
          Good morning, {firstName} ☀️
        </h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
          Your AI agents completed 34 tasks overnight. Here's your summary.
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 28 }}>
        {[
          { label: 'Open Positions', value: '24', delta: '+3', up: true, icon: '◈', color: '#2563EB', bg: '#EFF6FF' },
          { label: 'Screened Today', value: '147', delta: '+22%', up: true, icon: '◉', color: '#7C3AED', bg: '#F5F3FF' },
          { label: 'Interviews Scheduled', value: '18', delta: '+4', up: true, icon: '◷', color: '#10B981', bg: '#ECFDF5' },
          { label: 'AI Actions (24h)', value: '34', delta: '+11', up: true, icon: '✦', color: '#F59E0B', bg: '#FFFBEB' },
        ].map((card, i) => (
          <div key={i} style={{
            background: '#fff',
            borderRadius: 16,
            padding: '20px 22px',
            border: '1px solid #E2E8F0',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#64748B' }}>{card.label}</div>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: card.color }}>
                {card.icon}
              </div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {card.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#10B981' }}>↑ {card.delta}</span>
              <span style={{ fontSize: 12, color: '#94A3B8' }}>vs last week</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Hiring pipeline chart */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '24px 24px 16px', border: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Hiring Pipeline</div>
              <div style={{ fontSize: 12, color: '#94A3B8' }}>Applications, screened, and hires · 8 weeks</div>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748B' }}>
                <span style={{ width: 10, height: 2, background: '#BFDBFE', display: 'inline-block', borderRadius: 2 }} /> Applications
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748B' }}>
                <span style={{ width: 10, height: 2, background: '#7C3AED', display: 'inline-block', borderRadius: 2 }} /> Screened
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748B' }}>
                <span style={{ width: 10, height: 2, background: '#10B981', display: 'inline-block', borderRadius: 2 }} /> Hired
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hiringData} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BFDBFE" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#BFDBFE" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 12 }}
                labelStyle={{ fontWeight: 600, color: '#0F172A', marginBottom: 4 }}
              />
              <Area type="monotone" dataKey="applications" stroke="#2563EB" strokeWidth={2} fill="url(#appGrad)" />
              <Area type="monotone" dataKey="screened" stroke="#7C3AED" strokeWidth={2} fill="url(#screenGrad)" />
              <Area type="monotone" dataKey="hired" stroke="#10B981" strokeWidth={2} fill="none" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Recommendations */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>AI Actions</div>
            <button onClick={() => onNav('agents')} style={{ fontSize: 12, color: '#2563EB', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
              View all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recommendations.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderBottom: i < recommendations.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: r.color, flexShrink: 0 }}>
                  {r.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: '#0F172A', lineHeight: 1.4, marginBottom: 2 }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Upcoming interviews */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>Today's Interviews</div>
            <span style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 20 }}>
              {upcomingInterviews.length} scheduled
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {upcomingInterviews.map((iv, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: i < upcomingInterviews.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                <div style={{ width: 52, textAlign: 'right', fontSize: 12, fontWeight: 700, color: '#94A3B8', flexShrink: 0 }}>{iv.time}</div>
                <div style={{ width: 3, alignSelf: 'stretch', borderRadius: 2, background: iv.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{iv.candidate}</div>
                  <div style={{ fontSize: 12, color: '#64748B' }}>{iv.role} · {iv.interviewer}</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 6, background: '#F8FAFC', color: '#64748B', flexShrink: 0 }}>
                  {iv.type}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open positions */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>Open Positions</div>
            <button onClick={() => onNav('jobs')} style={{ fontSize: 12, color: '#2563EB', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
              Manage →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { title: 'Sr. Frontend Engineer', dept: 'Engineering', count: 47, target: 120, color: '#2563EB', days: 12 },
              { title: 'Product Designer', dept: 'Design', count: 23, target: 60, color: '#7C3AED', days: 7 },
              { title: 'Head of Marketing', dept: 'Marketing', count: 89, target: 200, color: '#10B981', days: 21 },
              { title: 'Backend Engineer (Go)', dept: 'Engineering', count: 31, target: 90, color: '#F59E0B', days: 5 },
            ].map((pos, i) => (
              <div key={i} style={{ padding: '12px 0', borderBottom: i < 3 ? '1px solid #F1F5F9' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{pos.title}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{pos.dept} · {pos.days}d open</div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: pos.color }}>{pos.count} applicants</span>
                </div>
                <div style={{ height: 4, background: '#F1F5F9', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(pos.count / pos.target) * 100}%`, background: pos.color, borderRadius: 4, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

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
    <div className="px-4 py-6 md:px-8 md:py-8 max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 m-0 mb-1 tracking-tight">
          Good morning, {firstName} ☀️
        </h1>
        <p className="text-[13px] md:text-sm text-slate-500 m-0">
          Your AI agents completed 34 tasks overnight. Here's your summary.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-6 md:mb-7">
        {[
          { label: 'Open Positions', value: '24', delta: '+3', up: true, icon: '◈', color: '#2563EB', bg: '#EFF6FF' },
          { label: 'Screened Today', value: '147', delta: '+22%', up: true, icon: '◉', color: '#7C3AED', bg: '#F5F3FF' },
          { label: 'Interviews Scheduled', value: '18', delta: '+4', up: true, icon: '◷', color: '#10B981', bg: '#ECFDF5' },
          { label: 'AI Actions (24h)', value: '34', delta: '+11', up: true, icon: '✦', color: '#F59E0B', bg: '#FFFBEB' },
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="text-xs font-medium text-slate-500">{card.label}</div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: card.bg, color: card.color }}>
                {card.icon}
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
              {card.value}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-emerald-500">↑ {card.delta}</span>
              <span className="text-xs text-slate-400">vs last week</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 md:gap-6 mb-5 md:mb-6">
        {/* Hiring pipeline chart */}
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
            <div>
              <div className="text-[15px] font-bold text-slate-900 mb-0.5">Hiring Pipeline</div>
              <div className="text-xs text-slate-400">Applications, screened, and hires · 8 weeks</div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-0.5 bg-blue-200 inline-block rounded-sm" /> Applications
              </span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-0.5 bg-purple-600 inline-block rounded-sm" /> Screened
              </span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-0.5 bg-emerald-500 inline-block rounded-sm" /> Hired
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
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-5">
            <div className="text-[15px] font-bold text-slate-900">AI Actions</div>
            <button onClick={() => onNav('agents')} className="text-xs text-blue-600 font-semibold bg-transparent border-none cursor-pointer p-0">
              View all →
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {recommendations.map((r, i) => (
              <div key={i} className={`flex gap-3 items-start py-2.5 ${i < recommendations.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0" style={{ background: r.bg, color: r.color }}>
                  {r.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-slate-900 leading-snug mb-0.5">{r.title}</div>
                  <div className="text-[11px] text-slate-400">{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
        {/* Upcoming interviews */}
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-5">
            <div className="text-[15px] font-bold text-slate-900">Today's Interviews</div>
            <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
              {upcomingInterviews.length} scheduled
            </span>
          </div>
          <div className="flex flex-col gap-0">
            {upcomingInterviews.map((iv, i) => (
              <div key={i} className={`flex items-center gap-3 py-3 ${i < upcomingInterviews.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="w-[52px] text-right text-xs font-bold text-slate-400 shrink-0">{iv.time}</div>
                <div className="w-1 self-stretch rounded-sm shrink-0" style={{ background: iv.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-slate-900">{iv.candidate}</div>
                  <div className="text-xs text-slate-500">{iv.role} · {iv.interviewer}</div>
                </div>
                <div className="text-[11px] font-semibold px-2 py-1 rounded-md bg-slate-50 text-slate-500 shrink-0">
                  {iv.type}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open positions */}
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-5">
            <div className="text-[15px] font-bold text-slate-900">Open Positions</div>
            <button onClick={() => onNav('jobs')} className="text-xs text-blue-600 font-semibold bg-transparent border-none cursor-pointer p-0">
              Manage →
            </button>
          </div>
          <div className="flex flex-col gap-0">
            {[
              { title: 'Sr. Frontend Engineer', dept: 'Engineering', count: 47, target: 120, color: '#2563EB', days: 12 },
              { title: 'Product Designer', dept: 'Design', count: 23, target: 60, color: '#7C3AED', days: 7 },
              { title: 'Head of Marketing', dept: 'Marketing', count: 89, target: 200, color: '#10B981', days: 21 },
              { title: 'Backend Engineer (Go)', dept: 'Engineering', count: 31, target: 90, color: '#F59E0B', days: 5 },
            ].map((pos, i) => (
              <div key={i} className={`py-3 ${i < 3 ? 'border-b border-slate-100' : ''}`}>
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <div className="text-[13px] font-semibold text-slate-900">{pos.title}</div>
                    <div className="text-[11px] text-slate-400">{pos.dept} · {pos.days}d open</div>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: pos.color }}>{pos.count} applicants</span>
                </div>
                <div className="h-1 bg-slate-100 rounded-full overflow-hidden w-full">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(pos.count / pos.target) * 100}%`, background: pos.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

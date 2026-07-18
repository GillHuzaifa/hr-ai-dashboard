import { useState } from 'react'

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    dept: 'Engineering',
    location: 'Remote · US',
    type: 'Full-time',
    status: 'active',
    applicants: 147,
    screened: 119,
    shortlisted: 12,
    posted: 'Jul 6, 2025',
    salary: '$160K–$200K',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Product Designer',
    dept: 'Design',
    location: 'San Francisco, CA',
    type: 'Full-time',
    status: 'active',
    applicants: 83,
    screened: 71,
    shortlisted: 8,
    posted: 'Jul 11, 2025',
    salary: '$130K–$160K',
    priority: 'high',
  },
  {
    id: 3,
    title: 'Head of Marketing',
    dept: 'Marketing',
    location: 'New York, NY',
    type: 'Full-time',
    status: 'active',
    applicants: 209,
    screened: 196,
    shortlisted: 6,
    posted: 'Jun 27, 2025',
    salary: '$170K–$210K',
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Backend Engineer (Go)',
    dept: 'Engineering',
    location: 'Remote · Global',
    type: 'Full-time',
    status: 'active',
    applicants: 91,
    screened: 78,
    shortlisted: 9,
    posted: 'Jul 13, 2025',
    salary: '$150K–$185K',
    priority: 'high',
  },
  {
    id: 5,
    title: 'Data Scientist',
    dept: 'Data',
    location: 'Remote · US',
    type: 'Full-time',
    status: 'paused',
    applicants: 44,
    screened: 38,
    shortlisted: 4,
    posted: 'Jun 20, 2025',
    salary: '$140K–$175K',
    priority: 'low',
  },
  {
    id: 6,
    title: 'Customer Success Manager',
    dept: 'Sales',
    location: 'Austin, TX',
    type: 'Full-time',
    status: 'active',
    applicants: 118,
    screened: 104,
    shortlisted: 11,
    posted: 'Jul 2, 2025',
    salary: '$90K–$120K',
    priority: 'medium',
  },
  {
    id: 7,
    title: 'DevOps Engineer',
    dept: 'Engineering',
    location: 'Remote · Global',
    type: 'Full-time',
    status: 'draft',
    applicants: 0,
    screened: 0,
    shortlisted: 0,
    posted: '—',
    salary: '$145K–$180K',
    priority: 'medium',
  },
]

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  active: { bg: '#ECFDF5', color: '#059669', label: 'Active' },
  paused: { bg: '#FFFBEB', color: '#D97706', label: 'Paused' },
  draft: { bg: '#F1F5F9', color: '#64748B', label: 'Draft' },
  closed: { bg: '#FEF2F2', color: '#DC2626', label: 'Closed' },
}

const PRIORITY_STYLES: Record<string, { color: string; label: string }> = {
  high: { color: '#EF4444', label: '↑ High' },
  medium: { color: '#F59E0B', label: '→ Med' },
  low: { color: '#94A3B8', label: '↓ Low' },
}

export function Jobs() {
  const [filter, setFilter] = useState<'all' | 'active' | 'paused' | 'draft'>('all')
  const [search, setSearch] = useState('')

  const filtered = jobs.filter(j => {
    const matchFilter = filter === 'all' || j.status === filter
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.dept.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <div style={{ padding: '32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--tp-text)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Open Positions
          </h1>
          <p style={{ fontSize: 14, color: 'var(--tp-muted)', margin: 0 }}>
            {jobs.filter(j => j.status === 'active').length} active · {jobs.length} total
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{
            background: 'var(--tp-surface2)', color: 'var(--tp-muted)', border: '1px solid var(--tp-border)',
            borderRadius: 10, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer',
          }}>
            ✦ Generate JD with AI
          </button>
          <button style={{
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            color: '#fff', border: 'none', borderRadius: 10,
            padding: '9px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            + Post New Job
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', background: 'var(--tp-surface2)', borderRadius: 10, padding: 3, border: '1px solid var(--tp-border)', gap: 2 }}>
          {(['all', 'active', 'paused', 'draft'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '6px 14px', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 12, fontWeight: 600, textTransform: 'capitalize',
                background: filter === f ? '#fff' : 'transparent',
                color: filter === f ? '#0F172A' : '#94A3B8',
                boxShadow: filter === f ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.15s',
              }}
            >
              {f === 'all' ? `All (${jobs.length})` : f === 'active' ? `Active (${jobs.filter(j => j.status === 'active').length})` : f === 'paused' ? `Paused (${jobs.filter(j => j.status === 'paused').length})` : `Draft (${jobs.filter(j => j.status === 'draft').length})`}
            </button>
          ))}
        </div>
        <div style={{ position: 'relative', flex: 1, maxWidth: 280 }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: 13 }}>⌕</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filter by role or dept…"
            style={{
              width: '100%', background: 'var(--tp-card)', border: '1px solid var(--tp-border)',
              borderRadius: 10, padding: '8px 12px 8px 30px', fontSize: 13, color: 'var(--tp-text)',
              outline: 'none', fontFamily: 'Inter, sans-serif',
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--tp-card)', borderRadius: 16, border: '1px solid var(--tp-border)', overflow: 'hidden' }}>
        {/* Table head */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2.5fr 1fr 1.2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr',
          gap: 0,
          padding: '12px 20px',
          borderBottom: '1px solid var(--tp-border)',
          background: 'var(--tp-surface2)',
        }}>
          {['Job Title', 'Status', 'Department', 'Applicants', 'Screened', 'Shortlisted', 'Priority', 'Posted'].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 700, color: 'var(--tp-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</div>
          ))}
        </div>

        {filtered.map((job, i) => (
          <div
            key={job.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '2.5fr 1fr 1.2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr',
              gap: 0,
              padding: '16px 20px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--tp-border)' : 'none',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'background 0.15s',
            }}
            className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--tp-text)', marginBottom: 3 }}>{job.title}</div>
              <div style={{ fontSize: 11, color: 'var(--tp-muted)' }}>{job.location} · {job.salary}</div>
            </div>
            <div>
              <span style={{
                fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20,
                background: STATUS_STYLES[job.status].bg, color: STATUS_STYLES[job.status].color,
              }}>
                {STATUS_STYLES[job.status].label}
              </span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--tp-secondary)' }}>{job.dept}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--tp-text)' }}>{job.applicants || '—'}</div>
            <div style={{ fontSize: 13, color: 'var(--tp-secondary)' }}>{job.screened || '—'}</div>
            <div style={{ fontSize: 13, color: '#7C3AED', fontWeight: job.shortlisted > 0 ? 700 : 400 }}>
              {job.shortlisted || '—'}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: PRIORITY_STYLES[job.priority].color }}>
              {PRIORITY_STYLES[job.priority].label}
            </div>
            <div style={{ fontSize: 12, color: 'var(--tp-muted)' }}>{job.posted}</div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--tp-muted)', fontSize: 14 }}>
            No jobs match your filter.
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const DATES = ['Jul 21', 'Jul 22', 'Jul 23', 'Jul 24', 'Jul 25']

const interviews = [
  {
    id: 1,
    candidate: 'Leila Okonkwo',
    role: 'Sr. Frontend Engineer',
    day: 0,
    time: '9:00 AM',
    duration: '1h',
    type: 'Technical',
    interviewer: 'Marcus T.',
    status: 'confirmed',
    initials: 'LO',
    color: '#2563EB',
  },
  {
    id: 2,
    candidate: 'Rodrigo Peña',
    role: 'Product Designer',
    day: 0,
    time: '10:30 AM',
    duration: '45m',
    type: 'Portfolio',
    interviewer: 'Nina K.',
    status: 'confirmed',
    initials: 'RP',
    color: '#7C3AED',
  },
  {
    id: 3,
    candidate: 'James Fairfax',
    role: 'Head of Marketing',
    day: 0,
    time: '2:00 PM',
    duration: '1h',
    type: 'Culture Fit',
    interviewer: 'CEO',
    status: 'confirmed',
    initials: 'JF',
    color: '#10B981',
  },
  {
    id: 4,
    candidate: 'Amara Diallo',
    role: 'Backend Engineer',
    day: 0,
    time: '4:00 PM',
    duration: '1.5h',
    type: 'System Design',
    interviewer: 'Tech Panel',
    status: 'pending',
    initials: 'AD',
    color: '#F59E0B',
  },
  {
    id: 5,
    candidate: 'Amir Hassan',
    role: 'Sr. Frontend Engineer',
    day: 1,
    time: '10:00 AM',
    duration: '1h',
    type: 'Technical',
    interviewer: 'Marcus T.',
    status: 'confirmed',
    initials: 'AH',
    color: '#2563EB',
  },
  {
    id: 6,
    candidate: 'Yuki Tanaka',
    role: 'Sr. Frontend Engineer',
    day: 2,
    time: '3:00 PM',
    duration: '1h',
    type: 'Technical',
    interviewer: 'Marcus T.',
    status: 'confirmed',
    initials: 'YT',
    color: '#2563EB',
  },
  {
    id: 7,
    candidate: 'Sofia Marchetti',
    role: 'Customer Success Mgr',
    day: 3,
    time: '11:00 AM',
    duration: '45m',
    type: 'Behavioral',
    interviewer: 'Sarah R.',
    status: 'confirmed',
    initials: 'SM',
    color: '#EC4899',
  },
  {
    id: 8,
    candidate: 'Kwame Asante',
    role: 'Data Scientist',
    day: 4,
    time: '2:30 PM',
    duration: '1h',
    type: 'Case Study',
    interviewer: 'Data Team',
    status: 'pending',
    initials: 'KA',
    color: '#14B8A6',
  },
]

const STATUS_BADGE: Record<string, { bg: string; color: string; label: string }> = {
  confirmed: { bg: '#ECFDF5', color: '#059669', label: '✓ Confirmed' },
  pending: { bg: '#FFFBEB', color: '#D97706', label: '○ Pending' },
  cancelled: { bg: '#FEF2F2', color: '#DC2626', label: '✕ Cancelled' },
}

export function Interviews() {
  const [view, setView] = useState<'week' | 'list'>('week')
  const [selectedDay, setSelectedDay] = useState(0)

  const todaysInterviews = interviews.filter(iv => iv.day === selectedDay)

  return (
    <div style={{ padding: '32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--tp-text)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Interviews
          </h1>
          <p style={{ fontSize: 14, color: 'var(--tp-muted)', margin: 0 }}>
            Week of Jul 21–25, 2025 · {interviews.length} scheduled
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ display: 'flex', background: 'var(--tp-surface2)', borderRadius: 10, padding: 3, border: '1px solid var(--tp-border)', gap: 2 }}>
            {(['week', 'list'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding: '6px 14px', borderRadius: 7, border: 'none', cursor: 'pointer',
                  fontSize: 12, fontWeight: 600, textTransform: 'capitalize',
                  background: view === v ? '#fff' : 'transparent',
                  color: view === v ? '#0F172A' : '#94A3B8',
                  boxShadow: view === v ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s',
                }}
              >
                {v === 'week' ? '⊞ Week' : '≡ List'}
              </button>
            ))}
          </div>
          <button style={{
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            color: '#fff', border: 'none', borderRadius: 10,
            padding: '9px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            ✦ Auto-schedule
          </button>
        </div>
      </div>

      {view === 'week' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 20 }}>
          {/* Day selector */}
          <div style={{ background: 'var(--tp-card)', borderRadius: 16, border: '1px solid var(--tp-border)', padding: 12, height: 'fit-content' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--tp-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', padding: '4px 8px', marginBottom: 8 }}>
              This Week
            </div>
            {DAYS.map((day, i) => {
              const count = interviews.filter(iv => iv.day === i).length
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(i)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    width: '100%', padding: '10px 10px', borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: selectedDay === i ? '#EFF6FF' : 'transparent',
                    marginBottom: 2, transition: 'all 0.15s',
                  }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: 13, fontWeight: selectedDay === i ? 700 : 500, color: selectedDay === i ? '#2563EB' : 'var(--tp-text)' }}>{day}</div>
                    <div style={{ fontSize: 11, color: 'var(--tp-muted)' }}>{DATES[i]}</div>
                  </div>
                  {count > 0 && (
                    <span style={{
                      fontSize: 11, fontWeight: 700, width: 20, height: 20, borderRadius: '50%',
                      background: selectedDay === i ? '#2563EB' : '#F1F5F9',
                      color: selectedDay === i ? '#fff' : '#64748B',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Day view */}
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--tp-text)', marginBottom: 16 }}>
              {DAYS[selectedDay]}, {DATES[selectedDay]} · {todaysInterviews.length} interview{todaysInterviews.length !== 1 ? 's' : ''}
            </div>
            {todaysInterviews.length === 0 ? (
              <div style={{ background: 'var(--tp-card)', borderRadius: 16, border: '1px solid var(--tp-border)', padding: '48px', textAlign: 'center', color: 'var(--tp-muted)', fontSize: 14 }}>
                No interviews scheduled for this day.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {todaysInterviews.map(iv => (
                  <InterviewCard key={iv.id} iv={iv} />
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ background: 'var(--tp-card)', borderRadius: 16, border: '1px solid var(--tp-border)', overflow: 'hidden' }}>
          {/* Header row */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 0.8fr 1fr 1fr 1fr', padding: '12px 20px', background: 'var(--tp-surface2)', borderBottom: '1px solid var(--tp-border)' }}>
            {['Candidate', 'Role', 'Day & Time', 'Type', 'Interviewer', 'Status'].map(h => (
              <div key={h} style={{ fontSize: 11, fontWeight: 700, color: 'var(--tp-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</div>
            ))}
          </div>
          {interviews.map((iv, i) => (
            <div
              key={iv.id}
              style={{
                display: 'grid', gridTemplateColumns: '2fr 1.5fr 0.8fr 1fr 1fr 1fr',
                padding: '14px 20px', alignItems: 'center',
                borderBottom: i < interviews.length - 1 ? '1px solid var(--tp-border)' : 'none',
                cursor: 'pointer', transition: 'background 0.15s',
              }}
              className="hover:bg-slate-50"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: iv.color + '22', color: iv.color, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {iv.initials}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--tp-text)' }}>{iv.candidate}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--tp-secondary)' }}>{iv.role}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--tp-text)' }}>{DAYS[iv.day]}</div>
                <div style={{ fontSize: 11, color: 'var(--tp-muted)' }}>{iv.time}</div>
              </div>
              <div style={{ fontSize: 12, background: 'var(--tp-surface2)', color: 'var(--tp-secondary)', padding: '4px 10px', borderRadius: 8, width: 'fit-content', fontWeight: 500 }}>{iv.type}</div>
              <div style={{ fontSize: 13, color: 'var(--tp-secondary)' }}>{iv.interviewer}</div>
              <div>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20, background: STATUS_BADGE[iv.status].bg, color: STATUS_BADGE[iv.status].color }}>
                  {STATUS_BADGE[iv.status].label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function InterviewCard({ iv }: { iv: typeof interviews[0] }) {
  return (
    <div style={{
      background: 'var(--tp-card)', borderRadius: 14, border: '1px solid var(--tp-border)',
      padding: '20px 22px', display: 'flex', gap: 16, alignItems: 'center',
      borderLeft: `4px solid ${iv.color}`,
    }}>
      <div style={{ textAlign: 'center', minWidth: 56, flexShrink: 0 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--tp-text)', lineHeight: 1 }}>{iv.time}</div>
        <div style={{ fontSize: 11, color: 'var(--tp-muted)', marginTop: 2 }}>{iv.duration}</div>
      </div>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: iv.color + '1A', color: iv.color, fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {iv.initials}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--tp-text)', marginBottom: 3 }}>{iv.candidate}</div>
        <div style={{ fontSize: 12, color: 'var(--tp-muted)' }}>{iv.role} · with {iv.interviewer}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 12, background: 'var(--tp-surface2)', color: 'var(--tp-secondary)', padding: '5px 12px', borderRadius: 8, fontWeight: 500 }}>{iv.type}</span>
        <span style={{
          fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 20,
          background: STATUS_BADGE[iv.status].bg, color: STATUS_BADGE[iv.status].color,
        }}>
          {STATUS_BADGE[iv.status].label}
        </span>
      </div>
    </div>
  )
}

import { useState } from 'react'

const candidate = {
  name: 'Leila Okonkwo',
  role: 'Sr. Frontend Engineer',
  location: 'San Francisco, CA',
  email: 'leila.okonkwo@email.com',
  phone: '+1 (415) 882-7731',
  matchScore: 96,
  headline: '6 years building performant, accessible React applications at Stripe, Figma, and early-stage startups. Specialized in design systems, TypeScript, and web performance.',
  skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Node.js', 'Tailwind CSS', 'Figma', 'Storybook', 'Jest', 'Web Performance', 'Accessibility', 'Design Systems'],
  strengths: [
    'Exceptional TypeScript proficiency — demonstrated across 3 large-scale projects',
    'Design systems experience at Figma directly matches team needs',
    'Strong open-source contributions (React ecosystem, 1.2k GitHub stars)',
    'Performance optimization track record: reduced LCP by 62% at Stripe',
  ],
  concerns: [
    'No direct experience with our internal data-viz library stack',
    'Salary expectation ($195K) at the top of our band',
  ],
  timeline: [
    { date: 'Jul 18, 2025', event: 'Application submitted', icon: '◈', color: '#2563EB' },
    { date: 'Jul 18, 2025', event: 'AI screening completed — 96% match score', icon: '✦', color: '#7C3AED' },
    { date: 'Jul 19, 2025', event: 'Shortlisted by TalentPilot Agent', icon: '◉', color: '#10B981' },
    { date: 'Jul 21, 2025', event: 'Technical interview scheduled with Marcus T.', icon: '◷', color: '#F59E0B' },
  ],
  experience: [
    { company: 'Stripe', role: 'Senior Frontend Engineer', period: '2022–Present', desc: 'Led redesign of Stripe Dashboard\'s component library used by 200M+ users. Reduced bundle size 40%.' },
    { company: 'Figma', role: 'Frontend Engineer', period: '2020–2022', desc: 'Built real-time collaboration features and contributed to the design system used by 8M designers.' },
    { company: 'Vercel (contract)', role: 'Frontend Consultant', period: '2019–2020', desc: 'Implemented Next.js App Router integrations for enterprise clients.' },
  ],
  notes: [
    { author: 'Marcus T.', date: 'Jul 21', text: 'Great cultural fit. Excellent communicator. Technical depth is impressive — she walked through the Stripe component system without any prompting. Strong hire recommendation.' },
  ],
}

const ScoreRing = ({ score }: { score: number }) => {
  const r = 36
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <svg width={88} height={88} viewBox="0 0 88 88">
      <circle cx={44} cy={44} r={r} fill="none" stroke="#F1F5F9" strokeWidth={8} />
      <circle
        cx={44} cy={44} r={r} fill="none"
        stroke="url(#scoreGrad)"
        strokeWidth={8}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 44 44)"
        style={{ transition: 'stroke-dashoffset 1s ease' }}
      />
      <defs>
        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <text x={44} y={44} dominantBaseline="middle" textAnchor="middle" fontSize={20} fontWeight={800} fill="#0F172A">{score}</text>
      <text x={44} y={58} dominantBaseline="middle" textAnchor="middle" fontSize={9} fill="#94A3B8">MATCH</text>
    </svg>
  )
}

export function CandidateProfile() {
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'notes'>('overview')

  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24, fontSize: 13, color: '#94A3B8' }}>
        <span>Candidates</span>
        <span>/</span>
        <span style={{ color: '#0F172A', fontWeight: 500 }}>Sr. Frontend Engineer</span>
        <span>/</span>
        <span style={{ color: '#0F172A', fontWeight: 600 }}>{candidate.name}</span>
      </div>

      {/* Profile header */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #E2E8F0', padding: '28px 32px', marginBottom: 24, display: 'flex', gap: 28, alignItems: 'flex-start' }}>
        {/* Avatar */}
        <div style={{
          width: 80, height: 80, borderRadius: 20, flexShrink: 0,
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 28, fontWeight: 700,
        }}>
          {candidate.name.split(' ').map(n => n[0]).join('')}
        </div>

        {/* Name + details */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.02em' }}>{candidate.name}</h1>
              <div style={{ fontSize: 14, color: '#64748B', fontWeight: 500 }}>{candidate.role} · {candidate.location}</div>
            </div>
            <ScoreRing score={candidate.matchScore} />
          </div>
          <p style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.7, margin: '12px 0 16px', maxWidth: 640 }}>
            {candidate.headline}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: '#64748B', display: 'flex', alignItems: 'center', gap: 5 }}>✉ {candidate.email}</span>
            <span style={{ color: '#E2E8F0' }}>·</span>
            <span style={{ fontSize: 12, color: '#64748B', display: 'flex', alignItems: 'center', gap: 5 }}>☎ {candidate.phone}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
          <button style={{
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            color: '#fff', border: 'none', borderRadius: 10,
            padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
            ◷ Schedule Interview
          </button>
          <button style={{
            background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0',
            borderRadius: 10, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            ✓ Send Offer
          </button>
          <button style={{
            background: '#FEF2F2', color: '#EF4444', border: '1px solid #FECACA',
            borderRadius: 10, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            ✕ Reject
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#fff', borderRadius: 12, padding: 4, border: '1px solid #E2E8F0', width: 'fit-content' }}>
        {(['overview', 'experience', 'notes'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 20px',
              borderRadius: 9,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
              background: activeTab === tab ? '#2563EB' : 'transparent',
              color: activeTab === tab ? '#fff' : '#64748B',
              transition: 'all 0.15s',
              textTransform: 'capitalize',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Skills */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 16 }}>Skills</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {candidate.skills.map(skill => (
                <span key={skill} style={{
                  background: '#F8FAFC', border: '1px solid #E2E8F0',
                  borderRadius: 8, padding: '5px 12px',
                  fontSize: 12, fontWeight: 500, color: '#334155',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* AI Strengths */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 14 }}>✦</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>AI Assessment — Strengths</span>
            </div>
            <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {candidate.strengths.map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: '#334155', lineHeight: 1.5 }}>
                  <span style={{ color: '#10B981', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>↑</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* AI Concerns */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 14 }}>⚠</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>AI Assessment — Concerns</span>
            </div>
            <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {candidate.concerns.map((c, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: '#334155', lineHeight: 1.5 }}>
                  <span style={{ color: '#F59E0B', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>!</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 16 }}>Interaction Timeline</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {candidate.timeline.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < candidate.timeline.length - 1 ? 16 : 0, position: 'relative' }}>
                  {i < candidate.timeline.length - 1 && (
                    <div style={{ position: 'absolute', left: 9, top: 20, bottom: 0, width: 2, background: '#F1F5F9' }} />
                  )}
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: t.color + '22', border: `2px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: t.color, flexShrink: 0, zIndex: 1 }}>
                    {t.icon}
                  </div>
                  <div style={{ flex: 1, paddingTop: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#0F172A' }}>{t.event}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{t.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'experience' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>Work Experience</div>
          {candidate.experience.map((exp, i) => (
            <div key={i} style={{ paddingBottom: i < candidate.experience.length - 1 ? 24 : 0, borderBottom: i < candidate.experience.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>{exp.role}</div>
                  <div style={{ fontSize: 13, color: '#2563EB', fontWeight: 600 }}>{exp.company}</div>
                </div>
                <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 500, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: '4px 10px' }}>{exp.period}</span>
              </div>
              <p style={{ fontSize: 13.5, color: '#64748B', lineHeight: 1.7, margin: 0 }}>{exp.desc}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'notes' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 20 }}>Interview Notes</div>
          {candidate.notes.map((note, i) => (
            <div key={i} style={{ background: '#F8FAFC', borderRadius: 12, padding: 20, border: '1px solid #E2E8F0', marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>
                    {note.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{note.author}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{note.date}</div>
                  </div>
                </div>
                <span style={{ background: '#ECFDF5', color: '#059669', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>
                  Strong Hire
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.7, margin: 0 }}>{note.text}</p>
            </div>
          ))}
          <button style={{
            background: '#F8FAFC', border: '1.5px dashed #CBD5E1', borderRadius: 12,
            padding: '12px', fontSize: 13, color: '#94A3B8', cursor: 'pointer', width: '100%', fontWeight: 500,
          }}>
            + Add interview note
          </button>
        </div>
      )}
    </div>
  )
}

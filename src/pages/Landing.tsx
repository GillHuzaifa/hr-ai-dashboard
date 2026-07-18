import { PublicLayout } from '../components/PublicLayout'
import type { Screen } from '../types'

interface LandingProps {
  onLogin: () => void
  onSignup: () => void
  onNav: (screen: Screen) => void
}

const features = [
  {
    icon: '◈',
    title: 'Resume Screening Agent',
    desc: 'Automatically parses and scores hundreds of resumes against your job requirements in seconds — not hours.',
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    icon: '◷',
    title: 'Interview Scheduling Agent',
    desc: 'Coordinates calendars, sends invites, and handles reschedules across your entire hiring pipeline autonomously.',
    color: '#7C3AED',
    bg: '#F5F3FF',
  },
  {
    icon: '◉',
    title: 'Employee Support Agent',
    desc: 'Answers HR policy questions, handles PTO requests, and routes complex cases — available 24/7.',
    color: '#10B981',
    bg: '#ECFDF5',
  },
  {
    icon: '◎',
    title: 'Workforce Analytics Agent',
    desc: 'Surfaces hiring trends, diversity insights, and predictive attrition risk before they become problems.',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
]

const testimonials = [
  {
    quote: "TalentPilot cut our time-to-hire from 42 days to 11. The resume screening alone saved us 20 hours a week.",
    name: 'Priya Nakashima',
    role: 'VP People, Stripe',
    avatar: 'PN',
    avatarBg: '#EFF6FF',
    avatarColor: '#2563EB',
  },
  {
    quote: "The AI agent workspace is genuinely impressive. It feels like having a tireless recruiter on the team.",
    name: 'Marcus Obi',
    role: 'Head of Talent, Vercel',
    avatar: 'MO',
    avatarBg: '#F5F3FF',
    avatarColor: '#7C3AED',
  },
  {
    quote: "We scaled from 50 to 300 employees this year without adding a single recruiter. TalentPilot made it possible.",
    name: 'Elena Vasquez',
    role: 'Chief People Officer, Linear',
    avatar: 'EV',
    avatarBg: '#ECFDF5',
    avatarColor: '#10B981',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/mo',
    desc: 'For early-stage teams getting hiring right from day one.',
    features: ['Up to 5 active jobs', '100 resumes/month', 'Resume Screening Agent', 'Email support'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$149',
    period: '/mo',
    desc: 'For scaling companies with active pipelines and multiple agents.',
    features: ['Unlimited active jobs', '1,000 resumes/month', 'All 4 AI Agents', 'Interview Scheduling', 'Analytics dashboard', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large organizations with bespoke compliance needs.',
    features: ['Unlimited everything', 'Custom AI training', 'SSO & SAML', 'Dedicated success manager', 'SLA guarantee', 'On-premise option'],
    cta: 'Book Demo',
    highlighted: false,
  },
]

export function Landing({ onLogin, onSignup, onNav }: LandingProps) {
  return (
    <PublicLayout onLogin={onLogin} onSignup={onSignup} onNav={onNav}>

      {/* Hero */}
      <section style={{
        padding: '96px 48px 80px',
        background: 'linear-gradient(160deg, #F8FAFF 0%, #F5F3FF 40%, #EFF6FF 80%, #fff 100%)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)',
          width: 800, height: 400, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 20, padding: '6px 14px', marginBottom: 32 }}>
          <span style={{ fontSize: 12, color: '#2563EB', fontWeight: 600 }}>✦ Now with GPT-4o powered agents</span>
        </div>

        <h1 style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', color: '#0F172A', margin: '0 auto 24px', maxWidth: 760 }}>
          Hire faster with{' '}
          <span style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            autonomous
          </span>{' '}
          HR agents
        </h1>
        <p style={{ fontSize: 20, color: '#64748B', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.6, fontWeight: 400 }}>
          TalentPilot deploys AI agents that screen resumes, schedule interviews, answer employee questions, and surface workforce insights — without you lifting a finger.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 64 }}>
          <button
            onClick={onSignup}
            style={{
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 24px rgba(37,99,235,0.35)',
            }}
          >
            Start Free Trial →
          </button>
          <button
            style={{
              background: '#fff',
              color: '#0F172A',
              border: '1px solid #E2E8F0',
              borderRadius: 12,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ▷ Book Demo
          </button>
        </div>

        {/* Chat illustration / hero visual */}
        <div style={{
          maxWidth: 780,
          margin: '0 auto',
          background: '#fff',
          borderRadius: 20,
          border: '1px solid #E2E8F0',
          boxShadow: '0 24px 80px rgba(15,23,42,0.12)',
          padding: 24,
          textAlign: 'left',
        }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {['#FF5F57','#FEBC2E','#28C840'].map(c => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
            ))}
            <div style={{ flex: 1, background: '#F1F5F9', borderRadius: 6, height: 10, marginLeft: 8 }} />
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {/* Chat panel */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ChatBubble role="user" text="Shortlist the top 5 React developers from last week's applications" />
              <ChatBubble role="ai" text="Analyzing 47 applications... Found 5 strong matches. Ranking by skill alignment, experience, and culture fit. ✦" />
              <ChatBubble role="user" text="Schedule first-round interviews with all 5 for next week" />
              <ChatBubble role="ai" text="Done! 5 interview invites sent for Mon–Wed slots. Calendar blocks added for the hiring panel. 📅" />
            </div>
            {/* Task panel */}
            <div style={{ width: 220, background: '#F8FAFC', borderRadius: 12, padding: 16, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.06em', marginBottom: 12 }}>AGENT ACTIVITY</div>
              {[
                { label: 'Resume parsing', done: true },
                { label: 'Skill scoring', done: true },
                { label: 'Shortlisting', done: true },
                { label: 'Calendar sync', done: true },
                { label: 'Sending invites', done: false, active: true },
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                    background: t.done ? '#10B981' : t.active ? '#2563EB' : '#E2E8F0',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 8, color: '#fff',
                  }}>
                    {t.done ? '✓' : t.active ? '…' : ''}
                  </div>
                  <span style={{ fontSize: 12, color: t.done ? '#0F172A' : t.active ? '#2563EB' : '#94A3B8', fontWeight: t.active ? 600 : 400 }}>
                    {t.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '96px 48px', background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#7C3AED', letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>
            AI Agents
          </div>
          <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.025em', margin: '0 0 16px', color: '#0F172A' }}>
            Four agents. One platform.
          </h2>
          <p style={{ fontSize: 17, color: '#64748B', maxWidth: 480, margin: '0 auto' }}>
            Deploy specialized AI agents that handle every stage of the talent lifecycle.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, maxWidth: 960, margin: '0 auto' }}>
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                background: '#fff',
                border: '1px solid #E2E8F0',
                borderRadius: 16,
                padding: 32,
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              className="hover:shadow-xl hover:-translate-y-1"
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: f.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, color: f.color, marginBottom: 20,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, color: '#0F172A' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #7C3AED 100%)', padding: '56px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 80, flexWrap: 'wrap' }}>
          {[
            { value: '73%', label: 'Reduction in time-to-hire' },
            { value: '40K+', label: 'Resumes screened daily' },
            { value: '98.2%', label: 'Candidate satisfaction' },
            { value: '500+', label: 'Companies trust TalentPilot' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 42, fontWeight: 800, color: '#fff', letterSpacing: '-0.025em' }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '96px 48px', background: '#F8FAFC' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Loved by HR teams
          </h2>
          <p style={{ fontSize: 17, color: '#64748B' }}>Join hundreds of companies hiring smarter.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 24, color: '#BFDBFE', marginBottom: 16 }}>"</div>
              <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.7, marginBottom: 24, fontStyle: 'italic' }}>{t.quote}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: t.avatarBg, color: t.avatarColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '96px 48px', background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Simple, transparent pricing
          </h2>
          <p style={{ fontSize: 17, color: '#64748B' }}>Start free. Scale as you grow. No surprises.</p>
        </div>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', alignItems: 'stretch', flexWrap: 'wrap', maxWidth: 1100, margin: '0 auto' }}>
          {pricingPlans.map((plan, i) => (
            <div key={i} style={{
              flex: '1 1 280px',
              maxWidth: 340,
              background: plan.highlighted ? 'linear-gradient(160deg, #1E40AF 0%, #6D28D9 100%)' : '#fff',
              color: plan.highlighted ? '#fff' : '#0F172A',
              border: plan.highlighted ? 'none' : '1px solid #E2E8F0',
              borderRadius: 20,
              padding: '36px 28px',
              boxShadow: plan.highlighted ? '0 20px 60px rgba(37,99,235,0.35)' : 'none',
              position: 'relative',
            }}>
              {plan.highlighted && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#F59E0B', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>
                  MOST POPULAR
                </div>
              )}
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, color: plan.highlighted ? 'rgba(255,255,255,0.8)' : '#64748B' }}>{plan.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginBottom: 8 }}>
                <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em' }}>{plan.price}</span>
                <span style={{ fontSize: 14, color: plan.highlighted ? 'rgba(255,255,255,0.7)' : '#94A3B8' }}>{plan.period}</span>
              </div>
              <p style={{ fontSize: 13, color: plan.highlighted ? 'rgba(255,255,255,0.75)' : '#64748B', marginBottom: 28 }}>{plan.desc}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: plan.highlighted ? 'rgba(255,255,255,0.9)' : '#334155' }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: plan.highlighted ? 'rgba(255,255,255,0.2)' : '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: plan.highlighted ? '#fff' : '#10B981', flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onSignup}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: 12,
                  border: plan.highlighted ? 'none' : '1.5px solid #E2E8F0',
                  background: plan.highlighted ? '#fff' : 'transparent',
                  color: plan.highlighted ? '#2563EB' : '#0F172A',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section style={{ padding: '80px 48px', textAlign: 'center', background: '#F8FAFC' }}>
        <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 16, color: '#0F172A' }}>
          Ready to hire at the speed of AI?
        </h2>
        <p style={{ fontSize: 17, color: '#64748B', marginBottom: 36 }}>Start your 14-day free trial. No credit card required.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
          <button onClick={onSignup} style={{
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            color: '#fff', border: 'none', borderRadius: 12,
            padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer',
            boxShadow: '0 4px 24px rgba(37,99,235,0.35)',
          }}>
            Start Free Trial →
          </button>
          <button style={{
            background: '#fff', color: '#0F172A', border: '1px solid #E2E8F0',
            borderRadius: 12, padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer',
          }}>
            Book Demo
          </button>
        </div>
      </section>

    </PublicLayout>
  )
}

function ChatBubble({ role, text }: { role: 'user' | 'ai'; text: string }) {
  const isUser = role === 'user'
  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
      {!isUser && (
        <div style={{
          width: 28, height: 28, borderRadius: 8, flexShrink: 0, marginRight: 8, marginTop: 2,
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 11, fontWeight: 700,
        }}>✦</div>
      )}
      <div style={{
        maxWidth: '75%',
        background: isUser ? '#EFF6FF' : '#fff',
        border: isUser ? '1px solid #BFDBFE' : '1px solid #E2E8F0',
        borderRadius: 12,
        padding: '10px 14px',
        fontSize: 13,
        color: '#0F172A',
        lineHeight: 1.5,
      }}>
        {text}
      </div>
    </div>
  )
}

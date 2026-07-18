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
      <section className="relative overflow-hidden text-center px-6 py-16 md:px-12 md:py-24 bg-gradient-to-br from-slate-50 via-purple-50 to-white">
        {/* Background decoration */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none" style={{
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
        }} />

        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-3.5 py-1.5 mb-8">
          <span className="text-xs text-blue-600 font-semibold">✦ Now with GPT-4o powered agents</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-slate-900 mx-auto mb-6 max-w-[760px]">
          Hire faster with{' '}
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">
            autonomous
          </span>{' '}
          HR agents
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-[560px] mx-auto mb-10 leading-relaxed">
          TalentPilot deploys AI agents that screen resumes, schedule interviews, answer employee questions, and surface workforce insights — without you lifting a finger.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={onSignup}
            className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-none rounded-xl px-7 py-3.5 text-[15px] font-semibold cursor-pointer shadow-[0_4px_24px_rgba(37,99,235,0.35)] hover:opacity-90"
          >
            Start Free Trial →
          </button>
          <button
            className="bg-white text-slate-900 border border-slate-200 rounded-xl px-7 py-3.5 text-[15px] font-semibold cursor-pointer hover:bg-slate-50"
          >
            ▷ Book Demo
          </button>
        </div>

        {/* Chat illustration / hero visual */}
        <div className="max-w-[780px] mx-auto bg-white rounded-2xl border border-slate-200 shadow-[0_24px_80px_rgba(15,23,42,0.12)] p-6 text-left">
          <div className="flex gap-2 mb-4">
            {['#FF5F57','#FEBC2E','#28C840'].map(c => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
            <div className="flex-1 bg-slate-100 rounded-md h-2.5 ml-2" />
          </div>
          <div className="flex flex-col md:flex-row gap-5">
            {/* Chat panel */}
            <div className="flex-1 flex flex-col gap-3">
              <ChatBubble role="user" text="Shortlist the top 5 React developers from last week's applications" />
              <ChatBubble role="ai" text="Analyzing 47 applications... Found 5 strong matches. Ranking by skill alignment, experience, and culture fit. ✦" />
              <ChatBubble role="user" text="Schedule first-round interviews with all 5 for next week" />
              <ChatBubble role="ai" text="Done! 5 interview invites sent for Mon–Wed slots. Calendar blocks added for the hiring panel. 📅" />
            </div>
            {/* Task panel */}
            <div className="w-full md:w-[220px] bg-slate-50 rounded-xl p-4 border border-slate-200 shrink-0">
              <div className="text-[11px] font-bold text-slate-400 tracking-wider mb-3">AGENT ACTIVITY</div>
              {[
                { label: 'Resume parsing', done: true },
                { label: 'Skill scoring', done: true },
                { label: 'Shortlisting', done: true },
                { label: 'Calendar sync', done: true },
                { label: 'Sending invites', done: false, active: true },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-2 mb-2.5">
                  <div className="w-4 h-4 rounded-full shrink-0 flex items-center justify-center text-[8px] text-white" style={{
                    background: t.done ? '#10B981' : t.active ? '#2563EB' : '#E2E8F0',
                  }}>
                    {t.done ? '✓' : t.active ? '…' : ''}
                  </div>
                  <span className={`text-xs ${t.done ? 'text-slate-900' : t.active ? 'text-blue-600 font-semibold' : 'text-slate-400'}`}>
                    {t.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 md:px-12 md:py-24 bg-white">
        <div className="text-center mb-16">
          <div className="text-xs font-bold text-purple-600 tracking-widest mb-3 uppercase">
            AI Agents
          </div>
          <h2 className="text-3xl md:text-[44px] font-extrabold tracking-tight mb-4 text-slate-900 leading-tight">
            Four agents. One platform.
          </h2>
          <p className="text-base md:text-[17px] text-slate-500 max-w-[480px] mx-auto">
            Deploy specialized AI agents that handle every stage of the talent lifecycle.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[960px] mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[22px] mb-5" style={{ background: f.bg, color: f.color }}>
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-2.5 text-slate-900">{f.title}</h3>
              <p className="text-[14px] text-slate-500 leading-relaxed m-0">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-gradient-to-br from-blue-700 to-purple-600 px-6 py-12 md:px-12 md:py-14">
        <div className="flex justify-center gap-10 md:gap-20 flex-wrap">
          {[
            { value: '73%', label: 'Reduction in time-to-hire' },
            { value: '40K+', label: 'Resumes screened daily' },
            { value: '98.2%', label: 'Candidate satisfaction' },
            { value: '500+', label: 'Companies trust TalentPilot' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-[42px] font-extrabold text-white tracking-tight">{s.value}</div>
              <div className="text-[13px] text-white/70 mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-16 md:px-12 md:py-24 bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[44px] font-extrabold tracking-tight mb-4 leading-tight">
            Loved by HR teams
          </h2>
          <p className="text-base md:text-[17px] text-slate-500">Join hundreds of companies hiring smarter.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-slate-200">
              <div className="text-2xl text-blue-200 mb-4">"</div>
              <p className="text-[14px] text-slate-700 leading-relaxed mb-6 italic">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold" style={{
                  background: t.avatarBg, color: t.avatarColor,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[13px] font-bold text-slate-900">{t.name}</div>
                  <div className="text-[12px] text-slate-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 md:px-12 md:py-24 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[44px] font-extrabold tracking-tight mb-4 leading-tight text-slate-900">
            Simple, transparent pricing
          </h2>
          <p className="text-base md:text-[17px] text-slate-500">Start free. Scale as you grow. No surprises.</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-6 justify-center items-stretch max-w-[1100px] mx-auto">
          {pricingPlans.map((plan, i) => (
            <div key={i} className="flex-1 w-full lg:max-w-[340px] rounded-[20px] p-7 md:p-9 relative" style={{
              background: plan.highlighted ? 'linear-gradient(160deg, #1E40AF 0%, #6D28D9 100%)' : '#fff',
              color: plan.highlighted ? '#fff' : '#0F172A',
              border: plan.highlighted ? 'none' : '1px solid #E2E8F0',
              boxShadow: plan.highlighted ? '0 20px 60px rgba(37,99,235,0.35)' : 'none',
            }}>
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[11px] font-bold px-3.5 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className={`text-[13px] font-semibold mb-2 ${plan.highlighted ? 'text-white/80' : 'text-slate-500'}`}>{plan.name}</div>
              <div className="flex items-baseline gap-0.5 mb-2">
                <span className="text-[44px] font-extrabold tracking-tight">{plan.price}</span>
                <span className={`text-[14px] ${plan.highlighted ? 'text-white/70' : 'text-slate-400'}`}>{plan.period}</span>
              </div>
              <p className={`text-[13px] mb-7 ${plan.highlighted ? 'text-white/75' : 'text-slate-500'}`}>{plan.desc}</p>
              <ul className="list-none p-0 m-0 mb-7 flex flex-col gap-2.5">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-center gap-2.5 text-[13px] ${plan.highlighted ? 'text-white/90' : 'text-slate-700'}`}>
                    <span className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0" style={{
                      background: plan.highlighted ? 'rgba(255,255,255,0.2)' : '#ECFDF5',
                      color: plan.highlighted ? '#fff' : '#10B981',
                    }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onSignup}
                className="w-full p-3 rounded-xl text-[14px] font-semibold cursor-pointer"
                style={{
                  border: plan.highlighted ? 'none' : '1.5px solid #E2E8F0',
                  background: plan.highlighted ? '#fff' : 'transparent',
                  color: plan.highlighted ? '#2563EB' : '#0F172A',
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="px-6 py-16 md:px-12 md:py-20 text-center bg-slate-50">
        <h2 className="text-3xl md:text-[44px] font-extrabold tracking-tight mb-4 text-slate-900 leading-tight">
          Ready to hire at the speed of AI?
        </h2>
        <p className="text-base md:text-[17px] text-slate-500 mb-9">Start your 14-day free trial. No credit card required.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onSignup} className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-none rounded-xl px-7 py-3.5 text-[15px] font-semibold cursor-pointer shadow-[0_4px_24px_rgba(37,99,235,0.35)]">
            Start Free Trial →
          </button>
          <button className="bg-white text-slate-900 border border-slate-200 rounded-xl px-7 py-3.5 text-[15px] font-semibold cursor-pointer hover:bg-slate-50">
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

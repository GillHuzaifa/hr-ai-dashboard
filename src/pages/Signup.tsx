import { useState } from 'react'

interface SignupProps {
  onBack: () => void
  onSuccess: () => void
  onGoToLogin: () => void
}

export function Signup({ onBack, onSuccess, onGoToLogin }: SignupProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [company, setCompany] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await fetch('http://localhost:8000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, company })
      })
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.detail || 'Signup failed')
      }
      
      localStorage.setItem('user', JSON.stringify(data))
      onSuccess()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', minHeight: '100vh', display: 'flex', background: '#F8FAFC' }}>
      {/* Left side: Form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px' }}>
        <button 
          onClick={onBack}
          style={{ alignSelf: 'flex-start', background: 'none', border: '1px solid #E2E8F0', borderRadius: 8, padding: '6px 12px', fontSize: 13, color: '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          ← Back
        </button>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 440, width: '100%', margin: '0 auto', padding: '24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 15, fontWeight: 700 }}>T</div>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>TalentPilot</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#7C3AED', background: '#F5F3FF', padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>AI</span>
          </div>

          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#0F172A', marginBottom: 8, letterSpacing: '-0.02em' }}>Start your free trial</h1>
          <p style={{ fontSize: 15, color: '#64748B', marginBottom: 32 }}>14-day free trial. No credit card required.</p>

          {error && (
            <div style={{ background: '#FEE2E2', color: '#B91C1C', padding: '12px 16px', borderRadius: 10, fontSize: 14, marginBottom: 24, border: '1px solid #F87171' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Jane Doe"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 14, outline: 'none', background: '#fff', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>Company</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  placeholder="Acme Inc"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 14, outline: 'none', background: '#fff', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="jane@company.com"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 14, outline: 'none', background: '#fff', boxSizing: 'border-box' }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Create a strong password"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 14, outline: 'none', background: '#fff', boxSizing: 'border-box' }}
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              style={{
                background: loading ? '#94A3B8' : 'linear-gradient(135deg, #2563EB, #7C3AED)',
                color: '#fff',
                border: 'none',
                borderRadius: 10,
                padding: '14px',
                fontSize: 15,
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                marginTop: 8,
                transition: 'opacity 0.2s',
                boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
              }}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ fontSize: 12, color: '#94A3B8', textAlign: 'center', marginTop: 16, lineHeight: 1.5 }}>
            By continuing, you agree to TalentPilot's <a href="#" style={{ color: '#64748B' }}>Terms of Service</a> and <a href="#" style={{ color: '#64748B' }}>Privacy Policy</a>.
          </p>

          <div style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: '#64748B' }}>
            Already have an account?{' '}
            <button onClick={onGoToLogin} style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: 600, cursor: 'pointer', padding: 0 }}>
              Sign in
            </button>
          </div>
        </div>
      </div>

      {/* Right side: Visual */}
      <div style={{ 
        flex: 1, 
        background: 'linear-gradient(160deg, #F1F5F9 0%, #E2E8F0 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
        position: 'relative'
      }}>
        {/* Subtle grid pattern background */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.2 }} />
        
        <div style={{ maxWidth: 480, width: '100%', position: 'relative', zIndex: 10 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', marginBottom: 24, letterSpacing: '-0.01em' }}>
            What you'll get in your trial
          </h2>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: '◈', title: 'Resume Screening Agent', desc: 'Process unlimited resumes automatically with AI parsing.' },
              { icon: '◷', title: 'Interview Scheduling', desc: 'Let our agent handle calendar syncs and back-and-forth emails.' },
              { icon: '◉', title: 'Employee Support', desc: 'Answer HR policy questions 24/7 without manual intervention.' }
            ].map((feature, i) => (
              <li key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#fff', border: '1px solid #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', fontSize: 18, flexShrink: 0, boxShadow: '0 2px 8px rgba(15,23,42,0.05)' }}>
                  {feature.icon}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 4 }}>{feature.title}</div>
                  <div style={{ fontSize: 14, color: '#64748B', lineHeight: 1.5 }}>{feature.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

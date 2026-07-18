import { useState } from 'react'

interface LoginProps {
  onBack: () => void
  onSuccess: () => void
  onGoToSignup: () => void
}

export function Login({ onBack, onSuccess, onGoToSignup }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.detail || 'Login failed')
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
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 400, width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 15, fontWeight: 700 }}>T</div>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>TalentPilot</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#7C3AED', background: '#F5F3FF', padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>AI</span>
          </div>

          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#0F172A', marginBottom: 8, letterSpacing: '-0.02em' }}>Welcome back</h1>
          <p style={{ fontSize: 15, color: '#64748B', marginBottom: 32 }}>Enter your details to access your dashboard.</p>

          {error && (
            <div style={{ background: '#FEE2E2', color: '#B91C1C', padding: '12px 16px', borderRadius: 10, fontSize: 14, marginBottom: 24, border: '1px solid #F87171' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 8 }}>Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 14, outline: 'none', background: '#fff', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Password</label>
                <a href="#" style={{ fontSize: 12, color: '#2563EB', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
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
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: '#64748B' }}>
            Don't have an account?{' '}
            <button onClick={onGoToSignup} style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: 600, cursor: 'pointer', padding: 0 }}>
              Sign up
            </button>
          </div>
        </div>
      </div>

      {/* Right side: Visual */}
      <div style={{ 
        flex: 1, 
        background: 'linear-gradient(160deg, #1E40AF 0%, #6D28D9 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '10%', right: '10%', width: 300, height: 300, background: 'rgba(255,255,255,0.05)', borderRadius: '50%', blur: '40px' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: 250, height: 250, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        
        <div style={{ maxWidth: 480, textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginBottom: 16, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Autopilot for your HR operations
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 40 }}>
            Join hundreds of modern companies using TalentPilot AI to screen candidates, schedule interviews, and manage employee support.
          </p>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: 24, textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', fontSize: 14, fontWeight: 700 }}>PN</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Priya Nakashima</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>VP People, Stripe</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)', fontStyle: 'italic', margin: 0, lineHeight: 1.6 }}>
              "TalentPilot cut our time-to-hire from 42 days to 11. The resume screening alone saved us 20 hours a week."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

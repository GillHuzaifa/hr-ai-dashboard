import React from 'react'
import type { Screen } from '../types'

interface PublicLayoutProps {
  children: React.ReactNode
  onLogin: () => void
  onSignup: () => void
  onNav: (screen: Screen) => void
}

export function PublicLayout({ children, onLogin, onSignup, onNav }: PublicLayoutProps) {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#fff', color: '#0F172A', minHeight: '100vh' }}>
      {/* Navbar */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2E8F0',
        padding: '0 48px',
        display: 'flex',
        alignItems: 'center',
        height: 64,
        gap: 32,
      }}>
        <div 
          onClick={() => onNav('landing')}
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
        >
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 15, fontWeight: 700,
          }}>T</div>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>TalentPilot</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#7C3AED', background: '#F5F3FF', padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>AI</span>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28, marginLeft: 16 }}>
          {[
            { label: 'Product', id: 'product' as Screen }, 
            { label: 'Agents', id: 'public_agents' as Screen }, 
            { label: 'Pricing', id: 'pricing' as Screen }, 
            { label: 'Blog', id: 'blog' as Screen }
          ].map(item => (
            <button 
              key={item.id} 
              onClick={() => onNav(item.id)}
              style={{ fontSize: 13, fontWeight: 500, color: '#64748B', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              className="hover:text-slate-900 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
          <button onClick={onLogin} style={{ fontSize: 13, fontWeight: 500, color: '#64748B', background: 'none', border: 'none', cursor: 'pointer' }}>
            Sign in
          </button>
          <button
            onClick={onSignup}
            style={{
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: '8px 18px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Start Free Trial
          </button>
        </div>
      </header>

      {children}

      {/* Footer */}
      <footer style={{ background: '#0F172A', color: '#94A3B8', padding: '56px 48px 32px' }}>
        <div style={{ display: 'flex', gap: 64, marginBottom: 48, flexWrap: 'wrap' }}>
          <div style={{ flex: '0 0 240px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>T</div>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>TalentPilot AI</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>Autonomous HR agents for modern companies.</p>
          </div>
          {[
            { heading: 'Product', items: ['Features', 'Agents', 'Pricing', 'Changelog', 'Roadmap'] },
            { heading: 'Company', items: ['About', 'Blog', 'Careers', 'Press', 'Legal'] },
            { heading: 'Support', items: ['Documentation', 'API Ref', 'Status', 'Contact'] },
          ].map(col => (
            <div key={col.heading}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.05em', marginBottom: 16, textTransform: 'uppercase' }}>{col.heading}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {col.items.map(item => (
                  <li key={item}><a href="#" style={{ fontSize: 13, color: '#94A3B8', textDecoration: 'none' }}>{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #1E293B', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13 }}>© 2025 TalentPilot AI, Inc. All rights reserved.</span>
          <span style={{ fontSize: 13 }}>Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </div>
  )
}

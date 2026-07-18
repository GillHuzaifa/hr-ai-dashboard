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
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 md:px-12 flex items-center h-16 gap-4 md:gap-8">
        <div 
          onClick={() => onNav('landing')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-[15px] font-bold">
            T
          </div>
          <span className="text-base font-bold text-slate-900 hidden sm:block">TalentPilot</span>
          <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded tracking-wider">AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-7 ml-4">
          {[
            { label: 'Product', id: 'product' as Screen }, 
            { label: 'Agents', id: 'public_agents' as Screen }, 
            { label: 'Pricing', id: 'pricing' as Screen }, 
            { label: 'Blog', id: 'blog' as Screen }
          ].map(item => (
            <button 
              key={item.id} 
              onClick={() => onNav(item.id)}
              className="text-[13px] font-medium text-slate-500 bg-transparent border-none cursor-pointer p-0 hover:text-slate-900 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex gap-3 items-center">
          <button onClick={onLogin} className="text-[13px] font-medium text-slate-500 bg-transparent border-none cursor-pointer hidden sm:block hover:text-slate-900">
            Sign in
          </button>
          <button
            onClick={onSignup}
            className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-none rounded-[10px] px-3 py-1.5 sm:px-4 sm:py-2 text-[12px] sm:text-[13px] font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            Start Free Trial
          </button>
        </div>
      </header>

      {children}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 px-6 py-10 md:px-12 md:py-14">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 mb-12">
          <div className="md:w-[240px] shrink-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-[13px] font-bold">T</div>
              <span className="text-[15px] font-bold text-white">TalentPilot AI</span>
            </div>
            <p className="text-[13px] leading-relaxed m-0">Autonomous HR agents for modern companies.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full">
            {[
              { heading: 'Product', items: ['Features', 'Agents', 'Pricing', 'Changelog', 'Roadmap'] },
              { heading: 'Company', items: ['About', 'Blog', 'Careers', 'Press', 'Legal'] },
              { heading: 'Support', items: ['Documentation', 'API Ref', 'Status', 'Contact'] },
            ].map(col => (
              <div key={col.heading}>
                <div className="text-[12px] font-bold text-white tracking-widest mb-4 uppercase">{col.heading}</div>
                <ul className="list-none p-0 m-0 flex flex-col gap-2">
                  {col.items.map(item => (
                    <li key={item}><a href="#" className="text-[13px] text-slate-400 no-underline hover:text-white transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <span className="text-[13px]">© 2026 TalentPilot AI, Inc. All rights reserved.</span>
          <span className="text-[13px]">Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </div>
  )
}

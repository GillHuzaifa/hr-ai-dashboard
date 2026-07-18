import type { Screen } from '../types'

interface SidebarProps {
  active: Screen
  onNav: (screen: Screen) => void
  isOpen?: boolean
  onClose?: () => void
}

const navItems: { id: Screen; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'agents', label: 'AI Agents', icon: '✦' },
  { id: 'jobs', label: 'Jobs', icon: '◈' },
  { id: 'candidates', label: 'Candidates', icon: '◉' },
  { id: 'interviews', label: 'Interviews', icon: '◷' },
  { id: 'employees', label: 'Employees', icon: '◎' },
  { id: 'analytics', label: 'Analytics', icon: '◈' },
]

const bottomItems: { id: Screen; label: string; icon: string }[] = [
  { id: 'settings', label: 'Settings', icon: '⚙' },
]

export function Sidebar({ active, onNav, isOpen, onClose }: SidebarProps) {
  const userStr = localStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  const userName = user?.name || 'Sarah Reynolds'
  const initials = userName.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
  const company = user?.company || 'Acme Corp'

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden transition-opacity" 
          onClick={onClose}
        />
      )}
      
      <aside
        className={`w-[220px] min-w-[220px] h-screen bg-white border-r border-slate-200 fixed left-0 top-0 z-50 flex flex-col transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}
      >
      {/* Logo */}
      <div style={{ padding: '20px 20px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            T
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>
              TalentPilot
            </div>
            <div style={{ fontSize: 10, color: '#7C3AED', fontWeight: 600, letterSpacing: '0.05em' }}>
              AI
            </div>
          </div>
        </div>
      </div>

      {/* Workspace selector */}
      <div style={{ padding: '0 12px 16px' }}>
        <div
          style={{
            background: '#F8FAFC',
            borderRadius: 10,
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            border: '1px solid #E2E8F0',
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 500, color: '#0F172A' }}>{company}</span>
          <span style={{ color: '#94A3B8', fontSize: 10 }}>⌄</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 8px', overflow: 'auto' }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#94A3B8', letterSpacing: '0.08em', padding: '4px 8px 8px', textTransform: 'uppercase' }}>
          Main
        </div>
        {navItems.map(item => (
          <NavItem
            key={item.id}
            item={item}
            active={active === item.id}
            onClick={() => onNav(item.id)}
          />
        ))}

        <div style={{ height: 1, background: '#E2E8F0', margin: '12px 4px' }} />

        <div style={{ fontSize: 10, fontWeight: 600, color: '#94A3B8', letterSpacing: '0.08em', padding: '4px 8px 8px', textTransform: 'uppercase' }}>
          System
        </div>
        {bottomItems.map(item => (
          <NavItem
            key={item.id}
            item={item}
            active={active === item.id}
            onClick={() => onNav(item.id)}
          />
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: '12px', borderTop: '1px solid #E2E8F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, cursor: 'pointer' }}
          className="hover:bg-slate-50 transition-colors">
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 12,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {userName}
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8' }}>HR Director</div>
          </div>
        </div>
      </div>
    </aside>
    </>
  )
}

function NavItem({
  item,
  active,
  onClick,
}: {
  item: { id: Screen; label: string; icon: string }
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '8px 10px',
        borderRadius: 10,
        border: 'none',
        cursor: 'pointer',
        background: active ? '#EFF6FF' : 'transparent',
        color: active ? '#2563EB' : '#64748B',
        fontSize: 13,
        fontWeight: active ? 600 : 400,
        textAlign: 'left',
        transition: 'all 0.15s ease',
        marginBottom: 2,
      }}
      className={!active ? 'hover:bg-slate-50 hover:text-slate-900' : ''}
    >
      <span style={{ fontSize: 14, width: 18, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
      {item.label}
      {item.id === 'agents' && (
        <span style={{
          marginLeft: 'auto',
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          color: '#fff',
          fontSize: 9,
          fontWeight: 700,
          padding: '1px 6px',
          borderRadius: 20,
          letterSpacing: '0.03em',
        }}>
          AI
        </span>
      )}
    </button>
  )
}

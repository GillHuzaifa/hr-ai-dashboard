import { useState } from 'react'

const employees = [
  { id: 1, name: 'Marcus Torres', role: 'Engineering Manager', dept: 'Engineering', location: 'San Francisco', joined: 'Jan 2022', status: 'active', initials: 'MT', color: '#2563EB', tenure: '3.5yr', salary: '$195K' },
  { id: 2, name: 'Nina Kowalski', role: 'Lead Designer', dept: 'Design', location: 'New York', joined: 'Mar 2022', status: 'active', initials: 'NK', color: '#7C3AED', tenure: '3.3yr', salary: '$155K' },
  { id: 3, name: 'Sarah Reynolds', role: 'HR Director', dept: 'HR', location: 'Chicago', joined: 'Jul 2021', status: 'active', initials: 'SR', color: '#EC4899', tenure: '4yr', salary: '$175K' },
  { id: 4, name: 'James Park', role: 'Senior Engineer', dept: 'Engineering', location: 'Remote', joined: 'Jun 2023', status: 'active', initials: 'JP', color: '#14B8A6', tenure: '2yr', salary: '$170K' },
  { id: 5, name: 'Amelia Chen', role: 'Product Manager', dept: 'Product', location: 'San Francisco', joined: 'Feb 2023', status: 'active', initials: 'AC', color: '#F59E0B', tenure: '2.4yr', salary: '$160K' },
  { id: 6, name: 'David Okonkwo', role: 'Backend Engineer', dept: 'Engineering', location: 'Remote', joined: 'Apr 2024', status: 'active', initials: 'DO', color: '#2563EB', tenure: '1.3yr', salary: '$155K' },
  { id: 7, name: 'Fatima Al-Rashid', role: 'Marketing Lead', dept: 'Marketing', location: 'Austin', joined: 'Sep 2022', status: 'active', initials: 'FA', color: '#10B981', tenure: '2.8yr', salary: '$125K' },
  { id: 8, name: 'Tom Bergman', role: 'Frontend Engineer', dept: 'Engineering', location: 'Remote', joined: 'Jan 2025', status: 'active', initials: 'TB', color: '#2563EB', tenure: '0.5yr', salary: '$145K' },
  { id: 9, name: 'Priya Chandra', role: 'Data Engineer', dept: 'Data', location: 'Seattle', joined: 'Nov 2023', status: 'active', initials: 'PC', color: '#7C3AED', tenure: '1.7yr', salary: '$165K' },
  { id: 10, name: 'Carlos Vega', role: 'Sales Director', dept: 'Sales', location: 'Miami', joined: 'Mar 2021', status: 'active', initials: 'CV', color: '#EF4444', tenure: '4.3yr', salary: '$140K' },
  { id: 11, name: 'Hannah Müller', role: 'Customer Success', dept: 'Sales', location: 'Remote', joined: 'Aug 2023', status: 'active', initials: 'HM', color: '#10B981', tenure: '1.9yr', salary: '$95K' },
  { id: 12, name: 'Riku Yamamoto', role: 'DevOps Engineer', dept: 'Engineering', location: 'Remote', joined: 'May 2024', status: 'onleave', initials: 'RY', color: '#64748B', tenure: '1.2yr', salary: '$150K' },
]

const depts = ['All', ...Array.from(new Set(employees.map(e => e.dept))).sort()]

const STATUS_BADGE: Record<string, { bg: string; color: string; label: string }> = {
  active: { bg: '#ECFDF5', color: '#059669', label: 'Active' },
  onleave: { bg: '#FFFBEB', color: '#D97706', label: 'On Leave' },
  offboarding: { bg: '#FEF2F2', color: '#DC2626', label: 'Offboarding' },
}

export function Employees() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')

  const filtered = employees.filter(e => {
    const matchDept = dept === 'All' || e.dept === dept
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase())
    return matchDept && matchSearch
  })

  return (
    <div style={{ padding: '32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--tp-text)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Employees
          </h1>
          <p style={{ fontSize: 14, color: 'var(--tp-muted)', margin: 0 }}>
            {employees.filter(e => e.status === 'active').length} active · {employees.length} total
          </p>
        </div>
        <button style={{
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          color: '#fff', border: 'none', borderRadius: 10,
          padding: '9px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>
          + Add Employee
        </button>
      </div>

      {/* Department chips + search */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {depts.map(d => (
            <button
              key={d}
              onClick={() => setDept(d)}
              style={{
                padding: '6px 14px', borderRadius: 20, border: '1px solid',
                borderColor: dept === d ? '#2563EB' : 'var(--tp-border)',
                background: dept === d ? '#EFF6FF' : 'var(--tp-card)',
                color: dept === d ? '#2563EB' : 'var(--tp-muted)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: 13 }}>⌕</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search employees…"
            style={{
              background: 'var(--tp-card)', border: '1px solid var(--tp-border)',
              borderRadius: 10, padding: '8px 12px 8px 30px', fontSize: 13, color: 'var(--tp-text)',
              outline: 'none', fontFamily: 'Inter, sans-serif', width: 220,
            }}
          />
        </div>
      </div>

      {/* Employee grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map(emp => (
          <div
            key={emp.id}
            style={{
              background: 'var(--tp-card)', borderRadius: 16, border: '1px solid var(--tp-border)',
              padding: '20px', cursor: 'pointer', transition: 'all 0.2s',
            }}
            className="hover:shadow-md hover:-translate-y-0.5"
          >
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: emp.color + '22', color: emp.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, fontWeight: 700,
              }}>
                {emp.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--tp-text)', marginBottom: 3 }}>{emp.name}</div>
                <div style={{ fontSize: 12, color: 'var(--tp-secondary)', marginBottom: 6 }}>{emp.role}</div>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                  background: STATUS_BADGE[emp.status].bg, color: STATUS_BADGE[emp.status].color,
                }}>
                  {STATUS_BADGE[emp.status].label}
                </span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Dept', value: emp.dept },
                { label: 'Location', value: emp.location },
                { label: 'Joined', value: emp.joined },
                { label: 'Tenure', value: emp.tenure },
              ].map(item => (
                <div key={item.label} style={{ background: 'var(--tp-surface2)', borderRadius: 8, padding: '8px 10px' }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--tp-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--tp-text)' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--tp-muted)', fontSize: 14 }}>
          No employees match your search.
        </div>
      )}
    </div>
  )
}

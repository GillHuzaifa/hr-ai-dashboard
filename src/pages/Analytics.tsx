import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts'

const velocityData = [
  { month: 'Feb', avgDays: 38 },
  { month: 'Mar', avgDays: 32 },
  { month: 'Apr', avgDays: 27 },
  { month: 'May', avgDays: 21 },
  { month: 'Jun', avgDays: 17 },
  { month: 'Jul', avgDays: 11 },
]

const departmentData = [
  { dept: 'Engineering', headcount: 78, open: 12 },
  { dept: 'Design', headcount: 18, open: 3 },
  { dept: 'Marketing', headcount: 22, open: 4 },
  { dept: 'Sales', headcount: 41, open: 6 },
  { dept: 'HR', headcount: 9, open: 1 },
  { dept: 'Finance', headcount: 14, open: 2 },
]

const diversityData = [
  { name: 'Women', value: 43, color: '#7C3AED' },
  { name: 'Men', value: 51, color: '#2563EB' },
  { name: 'Non-binary', value: 6, color: '#10B981' },
]

const hiringSourceData = [
  { month: 'May', Referral: 8, LinkedIn: 14, Organic: 5, Agency: 3 },
  { month: 'Jun', Referral: 11, LinkedIn: 18, Organic: 9, Agency: 4 },
  { month: 'Jul', Referral: 14, LinkedIn: 22, Organic: 12, Agency: 2 },
]

const insights = [
  {
    icon: '↑',
    color: '#10B981',
    bg: '#ECFDF5',
    title: 'Hiring velocity improved 71%',
    desc: 'Time-to-hire dropped from 38 days in February to 11 days in July — driven by AI screening automation.',
  },
  {
    icon: '!',
    color: '#F59E0B',
    bg: '#FFFBEB',
    title: 'Engineering bandwidth at risk',
    desc: '15% of engineering headcount is in interviews or transitioning. Consider backfilling 2–3 contractor roles for Q3.',
  },
  {
    icon: '◈',
    color: '#2563EB',
    bg: '#EFF6FF',
    title: 'LinkedIn outperforms other sources',
    desc: 'LinkedIn generates 54% of hires at 23% lower cost-per-hire than agencies. Consider reallocating agency budget.',
  },
  {
    icon: '✦',
    color: '#7C3AED',
    bg: '#F5F3FF',
    title: 'Gender parity improving',
    desc: 'Women represent 43% of Q2 hires — up from 31% in Q1. AI screening appears to reduce unconscious bias in shortlisting.',
  },
]

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export function Analytics() {
  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
          Workforce Analytics
        </h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
          AI-powered insights across your hiring pipeline · Q2–Q3 2025
        </p>
      </div>

      {/* Top KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 28 }}>
        {[
          { label: 'Avg. Time-to-Hire', value: '11 days', delta: '-71%', color: '#10B981' },
          { label: 'Cost per Hire', value: '$3,240', delta: '-28%', color: '#10B981' },
          { label: 'Offer Acceptance Rate', value: '84%', delta: '+12pp', color: '#10B981' },
          { label: 'Total Headcount', value: '182', delta: '+34 YTD', color: '#2563EB' },
        ].map((kpi, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '20px 22px', border: '1px solid #E2E8F0' }}>
            <div style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 10 }}>{kpi.label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{kpi.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: kpi.color }}>↑ {kpi.delta} vs Q1</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Hiring velocity */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #E2E8F0' }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Hiring Velocity</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>Average days from application to offer · last 6 months</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={velocityData} margin={{ left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="avgDays" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4, fill: '#2563EB', stroke: '#fff', strokeWidth: 2 }} name="Avg Days" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Diversity */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #E2E8F0' }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Gender Breakdown</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>Q2 hires · self-reported</div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={diversityData} cx="50%" cy="50%" outerRadius={65} labelLine={false} label={renderCustomLabel} dataKey="value">
                {diversityData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            {diversityData.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                <span style={{ color: '#64748B' }}>{d.name} — <strong>{d.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Department headcount */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #E2E8F0' }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Department Headcount</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>Current staff and open roles</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={departmentData} margin={{ left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="headcount" fill="#2563EB" radius={[4, 4, 0, 0]} name="Headcount" />
              <Bar dataKey="open" fill="#C4B5FD" radius={[4, 4, 0, 0]} name="Open Roles" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Source breakdown */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #E2E8F0' }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Hiring by Source</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>Where hires came from · last 3 months</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={hiringSourceData} margin={{ left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#64748B' }} />
              <Bar dataKey="Referral" stackId="a" fill="#10B981" radius={[0,0,0,0]} />
              <Bar dataKey="LinkedIn" stackId="a" fill="#2563EB" />
              <Bar dataKey="Organic" stackId="a" fill="#7C3AED" />
              <Bar dataKey="Agency" stackId="a" fill="#F59E0B" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights panel */}
      <div style={{ background: 'linear-gradient(160deg, #0F172A 0%, #1E293B 100%)', borderRadius: 20, padding: 32, border: '1px solid #1E293B' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14 }}>✦</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>AI Insights</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>Generated from your Q2–Q3 hiring data</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {insights.map((ins, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: ins.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: ins.color, fontWeight: 700, flexShrink: 0 }}>
                  {ins.icon}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{ins.title}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6 }}>{ins.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

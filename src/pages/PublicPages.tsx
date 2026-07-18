import { PublicLayout } from '../components/PublicLayout'
import type { Screen } from '../types'

interface PublicPageProps {
  onLogin: () => void
  onSignup: () => void
  onNav: (screen: Screen) => void
  title: string
  description: string
}

function GenericPublicPage({ onLogin, onSignup, onNav, title, description }: PublicPageProps) {
  return (
    <PublicLayout onLogin={onLogin} onSignup={onSignup} onNav={onNav}>
      <section style={{
        padding: '120px 48px',
        textAlign: 'center',
        background: 'linear-gradient(160deg, #F8FAFF 0%, #F5F3FF 40%, #EFF6FF 80%, #fff 100%)',
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1 style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.03em', color: '#0F172A', marginBottom: 24 }}>
          {title}
        </h1>
        <p style={{ fontSize: 20, color: '#64748B', maxWidth: 600, lineHeight: 1.6, marginBottom: 40 }}>
          {description}
        </p>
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
      </section>
    </PublicLayout>
  )
}

export function ProductPage(props: Omit<PublicPageProps, 'title' | 'description'>) {
  return <GenericPublicPage {...props} title="Product Features" description="Explore the powerful suite of AI agents and dashboards designed to supercharge your entire HR lifecycle." />
}

export function PublicAgentsPage(props: Omit<PublicPageProps, 'title' | 'description'>) {
  return <GenericPublicPage {...props} title="AI Agents" description="Meet your new digital workforce. Our specialized AI agents handle screening, scheduling, support, and analytics." />
}

export function PricingPage(props: Omit<PublicPageProps, 'title' | 'description'>) {
  return <GenericPublicPage {...props} title="Simple Pricing" description="Start for free and scale as you grow. Choose a plan that fits your company's hiring velocity." />
}

export function BlogPage(props: Omit<PublicPageProps, 'title' | 'description'>) {
  return <GenericPublicPage {...props} title="TalentPilot Blog" description="Insights, product updates, and thought leadership on the future of AI-driven HR." />
}

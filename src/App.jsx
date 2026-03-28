import './App.css'

const services = [
  {
    title: 'Reel Growth Engine',
    detail: 'Script, shoot, edit, and publish short-form reels engineered for retention.',
  },
  {
    title: 'Performance Ad Studio',
    detail: 'Meta and Google campaigns built around measurable lead and purchase goals.',
  },
  {
    title: 'Creator Partnerships',
    detail: 'Influencer collaborations with tracked attribution and weekly reporting.',
  },
  {
    title: 'Brand Voice Ops',
    detail: 'Calendar planning, captions, and comment workflows for consistent engagement.',
  },
]

const metrics = [
  { label: 'Accounts Managed', value: '82+' },
  { label: 'Avg Engagement Lift', value: '3.2x' },
  { label: 'Monthly Content Units', value: '1,150' },
  { label: 'Ad Spend Optimized', value: '$480k' },
]

const plans = [
  {
    tier: 'Starter',
    price: '$249',
    period: '/month',
    description: 'For local businesses starting social media growth.',
    points: ['12 posts/month', '2 ad creatives', 'Weekly analytics summary'],
  },
  {
    tier: 'Scale',
    price: '$699',
    period: '/month',
    description: 'For brands that want daily momentum and lead generation.',
    points: ['30 posts/month', 'Ad account management', 'Bi-weekly strategy calls'],
    featured: true,
  },
  {
    tier: 'Dominance',
    price: '$1,499',
    period: '/month',
    description: 'For teams pushing aggressive growth with full-funnel support.',
    points: ['Daily content ops', 'UGC + influencer sourcing', 'Custom dashboard + SLA'],
  },
]

const testimonials = [
  {
    quote:
      'We moved from random posting to a real content machine. Leads doubled in 9 weeks.',
    name: 'Arjun Reddy',
    role: 'Founder, PeakFit Studio',
  },
  {
    quote:
      'Campaign clarity is the biggest difference. Every rupee now has an outcome.',
    name: 'Sravya N',
    role: 'Marketing Lead, HomeHalo Interiors',
  },
]

function App() {
  return (
    <div className="app">
      <header className="topbar reveal">
        <div className="brand-wrap">
          <p className="brand-tag">Social Media Agency SaaS</p>
          <h1>KarthiVerse Growth OS</h1>
        </div>
        <nav aria-label="Primary" className="top-nav">
          <a href="#services">Services</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#plans">Plans</a>
          <a
            className="btn btn-ghost"
            href="https://www.instagram.com/oreyymentaloda_/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-grid section reveal">
          <article className="hero-copy">
            <p className="eyebrow">Built for agencies and creator-first brands</p>
            <h2>
              Run content, ads, and client reporting from one sharp, high-speed workflow.
            </h2>
            <p>
              Designed by <strong>Vinjamuri Karthik</strong>, this SaaS concept turns social media
              execution into a measurable revenue system.
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#plans">
                Start Free Strategy Sprint
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.instagram.com/oreyymentaloda_/"
                target="_blank"
                rel="noreferrer"
              >
                View Profile
              </a>
            </div>
          </article>
          <aside className="hero-panel" aria-label="Campaign snapshot">
            <p className="panel-title">Live Performance Feed</p>
            <div className="kpi-grid">
              {metrics.map((item) => (
                <div key={item.label} className="kpi-card">
                  <p>{item.label}</p>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <div className="pulse-row" aria-hidden="true">
              <span style={{ '--level': '82%' }}></span>
              <span style={{ '--level': '58%' }}></span>
              <span style={{ '--level': '74%' }}></span>
              <span style={{ '--level': '96%' }}></span>
              <span style={{ '--level': '63%' }}></span>
              <span style={{ '--level': '88%' }}></span>
            </div>
          </aside>
        </section>

        <section className="trust-strip section reveal" aria-label="Client categories">
          <p>D2C</p>
          <p>EdTech</p>
          <p>Hospitality</p>
          <p>Fitness</p>
          <p>Real Estate</p>
          <p>Creators</p>
        </section>

        <section id="services" className="section reveal">
          <div className="section-title">
            <p>Service Stack</p>
            <h3>Execution systems that remove content chaos</h3>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <h4>{service.title}</h4>
                <p>{service.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="dashboard" className="section reveal dashboard-block">
          <div className="section-title">
            <p>Agency Dashboard</p>
            <h3>One workspace for creatives, media buyers, and clients</h3>
          </div>
          <div className="dashboard-grid">
            <article className="module timeline-module">
              <h4>Campaign Timeline</h4>
              <ul>
                <li>
                  <strong>09:00</strong>
                  <span>Reel concept approved for HomeHalo Interiors</span>
                </li>
                <li>
                  <strong>11:30</strong>
                  <span>Ad set duplicated with creative variant B</span>
                </li>
                <li>
                  <strong>14:10</strong>
                  <span>Weekly report auto-shared with 12 client accounts</span>
                </li>
              </ul>
            </article>
            <article className="module chart-module">
              <h4>Audience Retention Pulse</h4>
              <div className="chart-bars" aria-hidden="true">
                <span style={{ '--h': '52%' }}></span>
                <span style={{ '--h': '68%' }}></span>
                <span style={{ '--h': '44%' }}></span>
                <span style={{ '--h': '79%' }}></span>
                <span style={{ '--h': '88%' }}></span>
                <span style={{ '--h': '61%' }}></span>
                <span style={{ '--h': '72%' }}></span>
              </div>
            </article>
          </div>
        </section>

        <section id="plans" className="section reveal">
          <div className="section-title">
            <p>Pricing</p>
            <h3>Pick a plan, launch your next growth sprint</h3>
          </div>
          <div className="plan-grid">
            {plans.map((plan) => (
              <article key={plan.tier} className={`plan-card${plan.featured ? ' featured' : ''}`}>
                <h4>{plan.tier}</h4>
                <p className="plan-price">
                  {plan.price}
                  <span>{plan.period}</span>
                </p>
                <p>{plan.description}</p>
                <ul>
                  {plan.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button type="button" className="btn btn-solid">
                  Choose {plan.tier}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal testimonial-section">
          <div className="section-title">
            <p>Client Voice</p>
            <h3>What teams say after moving to this operating model</h3>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p className="quote">&quot;{item.quote}&quot;</p>
                <p className="byline">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="section reveal footer-cta">
        <h3>Want this exact growth system for your brand?</h3>
        <p>
          Connect with Vinjamuri Karthik on Instagram and start your next performance sprint.
        </p>
        <a
          className="btn btn-solid"
          href="https://www.instagram.com/oreyymentaloda_/"
          target="_blank"
          rel="noreferrer"
        >
          Message on Instagram
        </a>
      </footer>
    </div>
  )
}

export default App

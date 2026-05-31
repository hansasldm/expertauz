import { Link } from 'react-router-dom';
import '../styles/Services.css';

const whyChoose = [
  { title: 'Super-Fast Payments', desc: 'Most invoices processed within 1–2 business days.' },
  { title: 'Easy Budget Access', desc: 'Clear, monthly statements that are simple to understand.' },
  { title: 'Personal Guidance', desc: 'Direct access to your own plan manager anytime.' },
  { title: 'Nationwide Reach', desc: 'Supporting participants across all Australian states and territories.' },
  { title: 'No Out-of-Pocket Costs', desc: 'Our services are fully covered by your NDIS plan.' },
  { title: 'Dedicated Support', desc: 'Direct access to your own plan manager anytime.' },
];

const howHelps = [
  { title: 'Save Time', desc: 'No more tracking invoices or spending hours on paperwork. We do it all for you.' },
  { title: 'Stay Compliant', desc: "Every claim is checked against the NDIS price guide — so you're always audit-ready." },
  { title: 'Avoid Overspending', desc: 'We monitor your budget closely and alert you before any category runs low.' },
  { title: 'Enjoy Flexibility', desc: 'Choose your preferred providers — registered or not — and change them anytime.' },
];

const cities = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra'];

export default function Services() {
  return (
    <main>
      <section className="svc-hero">
        <div className="svc-hero__container">
          <h1 className="svc-hero__title">Your Trusted Partner for NDIS Plan Management in Australia</h1>
          <p className="svc-hero__subtitle">Managing your NDIS funding can be time-consuming and confusing. At Expert Auz Plan Management, we take the stress out of it. We're a registered NDIS Plan Management provider, here to help participants, carers, and support coordinators handle the financial side of NDIS plans with speed, accuracy, and transparency.</p>
          <p className="svc-hero__highlight">Our service is 100% funded by the NDIS, so there are no out-of-pocket costs for you.</p>
          <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
        </div>
      </section>

      <section className="svc-what section">
        <div className="section-header">
          <h2 className="section-title">What We Do for You</h2>
          <p className="section-subtitle">We manage every financial detail of your NDIS plan so you can focus on your goals.</p>
        </div>
        <div className="svc-what__grid">
          <Link to="/services/plan-management" className="svc-main-card">
            <div className="svc-main-card__icon">📋</div>
            <h3>Plan Management</h3>
            <p>At Expert Auz Plan Management, we make NDIS Plan Management simple, transparent, and stress-free. As a trusted NDIS-registered Plan Management provider, we handle your NDIS funding, invoices, and budget tracking so you can focus on achieving your goals.</p>
            <span className="svc-main-card__link">Learn More →</span>
          </Link>
          <Link to="/services/personal-support" className="svc-main-card">
            <div className="svc-main-card__icon">🤝</div>
            <h3>Personal Support</h3>
            <p>We understand that every NDIS participant deserves compassionate, reliable, and personalised care. From assistance with personal care and household tasks to community participation and mobility support, our trained staff ensure your comfort and dignity.</p>
            <span className="svc-main-card__link">Learn More →</span>
          </Link>
          <Link to="/services/budget-tracking" className="svc-main-card">
            <div className="svc-main-card__icon">📈</div>
            <h3>Budget Tracking & Reporting</h3>
            <p>We help you stay in full control of your NDIS funding through accurate budget tracking and transparent reporting. Our expert team ensures every dollar in your plan is monitored, managed, and reported with complete clarity.</p>
            <span className="svc-main-card__link">Learn More →</span>
          </Link>
        </div>
      </section>

      <section className="svc-why section--grey section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Expert Auz Plan Management</h2>
          <p className="section-subtitle">Choosing the right plan manager matters. Here's why participants across Australia choose us:</p>
        </div>
        <div className="svc-why__grid">
          {whyChoose.map((w, i) => (
            <div className="svc-why__card" key={i}>
              <h3><i className="fas fa-check-circle" style={{ color: 'var(--secondary-accent)', marginRight: '8px' }}></i> {w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-help section">
        <div className="section-header">
          <h2 className="section-title">How Our Service Helps You Succeed</h2>
        </div>
        <div className="svc-help__grid">
          {howHelps.map((h, i) => (
            <div className="svc-help__card" key={i}>
              <h3><i className="fas fa-star" style={{ color: 'var(--secondary-accent)', marginRight: '8px' }}></i> {h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-started section--grey section">
        <div className="section-header">
          <h2 className="section-title">How to Get Started</h2>
          <p className="section-subtitle">Getting started is easy and takes less than 10 minutes.</p>
        </div>
        <div className="svc-started__steps">
          {['Sign Up — Complete our quick registration form or call us directly.',
            "Share Your NDIS Plan — Send us a copy of your plan so we can set up your account.",
            "We Take Over — We'll start managing your invoices and payments straight away.",
            'Relax — You stay in control while we handle the details.'
          ].map((s, i) => (
            <div className="svc-started__step" key={i}>
              <div className="svc-started__step-num">{String(i + 1).padStart(2, '0')}</div>
              <p>{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-areas section">
        <div className="section-header">
          <h2 className="section-title">Areas We Serve</h2>
          <p className="section-subtitle">We provide NDIS Plan Management services nationwide</p>
        </div>
        <div className="svc-areas__pills">
          {cities.map((c, i) => <span className="svc-areas__pill" key={i}>{c}</span>)}
        </div>
        <p className="svc-areas__note">No matter where you are — our team is here to make managing your NDIS plan easier.</p>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Ready to Simplify Your NDIS Journey?</h2>
        <p className="home-cta__desc">Join hundreds of participants who trust Expert Auz Plan Management for transparent, fast, and reliable support.</p>
        <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
      </section>
    </main>
  );
}

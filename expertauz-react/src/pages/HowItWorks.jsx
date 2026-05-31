import { Link } from 'react-router-dom';
import '../styles/HowItWorks.css';

const steps = [
  { num: '01', title: 'Join Expert Auz', desc: 'Signing up is quick and free. You can register online or speak directly with our friendly team.', details: ['Your full name and NDIS number', 'A copy of your current NDIS plan', 'Contact details for you and (optional) your support coordinator'] },
  { num: '02', title: 'Share Your Plan & Goals', desc: 'We review your plan to understand your funding categories, goals, and priorities.', details: ['The supports you currently use', 'Providers you wish to work with (registered or unregistered)', 'Any special billing or reporting requirements'] },
  { num: '03', title: 'We Process & Pay Invoices', desc: 'This is where we make your life easy. Your providers send invoices directly to us.', details: ['Check each invoice against NDIS price limits', 'Submit claims to the NDIA for payment', 'Pay your provider within 1-2 business days'] },
  { num: '04', title: 'Stay Informed & In Control', desc: "You'll receive monthly statements showing your spending and remaining funds.", details: ['Each invoice paid', 'Spending by category', 'Remaining funds available'] },
];

const switchSteps = [
  { title: 'Notify Your Current Plan Manager', desc: "Let your current plan manager and NDIA know you'd like to switch." },
  { title: 'We Handle the Transition', desc: 'We contact them to handle the transition on your behalf.' },
  { title: 'Seamless Continuation', desc: 'Your funds continue seamlessly under our management.' },
];

const whyChoose = [
  { title: 'Super-Fast Payments', desc: 'Most invoices processed within 1–2 business days.' },
  { title: 'Easy Budget Access', desc: 'Clear, monthly statements that are simple to understand.' },
  { title: 'Personal Guidance', desc: 'Direct access to your own plan manager anytime.' },
  { title: 'Nationwide Reach', desc: 'Supporting participants across all Australian states and territories.' },
  { title: 'No Out-of-Pocket Costs', desc: 'Our services are fully covered by your NDIS plan.' },
  { title: 'Dedicated Support', desc: 'Direct access to your own plan manager anytime.' },
];

export default function HowItWorks() {
  return (
    <main>
      <section className="hiw-hero"><div className="hiw-hero__container">
        <h1>How NDIS Plan Management Works</h1>
        <p className="hiw-hero__subtitle-main">Managing Your NDIS Plan Made Simple</p>
        <p className="hiw-hero__desc">At Expert Auz Plan Management, we believe your NDIS experience should be easy, transparent, and stress-free. That's why we've created a clear, four-step process to handle your plan's finances while you stay in control of your goals.</p>
        <p className="hiw-hero__tagline">We manage the admin — you keep the freedom.</p>
      </div></section>

      <section className="hiw-steps section">
        <div className="section-header">
          <h2 className="section-title">Our Simple 4-Step Process</h2>
          <p className="section-subtitle">We've streamlined NDIS plan management to make it effortless for you</p>
        </div>
        <div className="hiw-steps__container">
          {steps.map((s, i) => (
            <div className="hiw-step" key={i}>
              <div className="hiw-step__number">{s.num}</div>
              <div className="hiw-step__content">
                <h3 className="hiw-step__title">{s.title}</h3>
                <p className="hiw-step__desc">{s.desc}</p>
                <ul className="hiw-step__details">
                  {s.details.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="hiw-switch section--grey section">
        <div className="section-header">
          <h2 className="section-title">Switching to Expert Auz Is Easy</h2>
          <p className="section-subtitle">Already have a plan manager? No problem. You can switch to Expert Auz at any time — there's no cost and no interruption to your services.</p>
        </div>
        <div className="hiw-switch__steps">
          {switchSteps.map((s, i) => (
            <div className="hiw-switch__step" key={i}>
              <div className="hiw-switch__step-num">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="hiw-switch__note">Participants often switch to us for faster payments, clearer communication, and better support.</p>
      </section>

      <section className="hiw-why section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Expert Auz Plan Management</h2>
          <p className="section-subtitle">Choosing the right plan manager matters. Here's why participants across Australia choose us:</p>
        </div>
        <div className="hiw-why__grid">
          {whyChoose.map((w, i) => (
            <div className="hiw-why__card" key={i}>
              <h3><i className="fas fa-check-circle" style={{ color: 'var(--secondary-accent)', marginRight: '8px' }}></i> {w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Ready to Simplify Your NDIS Journey?</h2>
        <p className="home-cta__desc">Join hundreds of participants who trust Expert Auz Plan Management for transparent, fast, and reliable support. Your plan. Your choice. Our expertise.</p>
        <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
      </section>
    </main>
  );
}

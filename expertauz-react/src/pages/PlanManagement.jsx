import { Link } from 'react-router-dom';
import '../styles/ServicesInner.css';

const whyChoose = [
  { title: 'Super-Fast Payments', desc: 'Most invoices processed within 1–2 business days.' },
  { title: 'Easy Budget Access', desc: 'Clear, monthly statements that are simple to understand.' },
  { title: 'Personal Guidance', desc: 'Direct access to your own plan manager anytime.' },
  { title: 'Nationwide Reach', desc: 'Supporting participants across all Australian states and territories.' },
  { title: 'No Out-of-Pocket Costs', desc: 'Our services are fully covered by your NDIS plan.' },
  { title: 'Dedicated Support', desc: 'Direct access to your own plan manager anytime.' },
];

const faqs = [
  { q: 'What Is NDIS Plan Management?', a: 'NDIS Plan Management is a service that helps you handle the financial and administrative side of your NDIS plan. Your Plan Manager (that\'s us) takes care of paying providers, lodging claims with the NDIA, tracking budgets, and sending you regular spending reports — while you stay in control of your supports.' },
  { q: 'Does Plan Management Cost Me Anything?', a: 'No. Plan Management is fully funded by the NDIS when included in your plan. There are no out-of-pocket costs for you.' },
  { q: 'Can I Use Unregistered Providers?', a: 'Yes. With Plan Management, you can choose both registered and unregistered providers, giving you more flexibility and choice.' },
  { q: 'How Quickly Are Invoices Paid?', a: 'Most invoices are processed within 1–2 business days once received and validated.' },
];

const steps = [
  { num: '01', title: 'Sign Up', desc: 'Complete our quick registration form or call us directly.' },
  { num: '02', title: 'Share Your NDIS Plan', desc: 'Send us a copy of your plan so we can set up your account.' },
  { num: '03', title: 'We Take Over', desc: "We'll start managing your invoices and payments straight away." },
  { num: '04', title: 'Relax', desc: 'You stay in control while we handle the details.' },
];

const cities = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra'];

const whatWeCanDo = [
  { title: 'Pay Provider Invoices', desc: 'We receive, validate, and pay your providers quickly and accurately.' },
  { title: 'Lodge NDIS Claims', desc: 'We submit claims to the NDIA and handle the financial admin for you.' },
  { title: 'Track Your Budget', desc: 'Get clear updates so you always know your available funds.' },
  { title: 'Provide Monthly Statements', desc: 'Receive transparent reports showing spending by support category.' },
  { title: 'Support Plan Reviews', desc: 'Use clear financial records to prepare for plan review conversations.' },
  { title: 'Offer Dedicated Guidance', desc: 'Speak to a real plan manager whenever you need help.' },
];

export default function PlanManagement() {
  return (
    <main>
      <section className="inner-hero">
        <div className="inner-hero__container">
          <h1>Plan Management</h1>
          <p className="inner-hero__subtitle">Your Trusted Partner for NDIS Plan Management in Australia</p>
        </div>
      </section>

      <section className="inner-content inner-content--with-image section">
        <div className="inner-content__text">
          <h2>What Is NDIS Plan Management?</h2>
          <p>Managing your NDIS funding can be time-consuming and confusing. At Expert Auz Plan Management, we take the stress out of it. We're a registered NDIS Plan Management provider, here to help participants, carers, and support coordinators handle the financial side of NDIS plans with speed, accuracy, and transparency.</p>
          <p>Our service is 100% funded by the NDIS, so there are no out-of-pocket costs for you.</p>

          <div className="inner-content__feature-block">
            <h3>How We Support You</h3>
            <ul className="inner-content__list">
              <li><strong>Freedom of Choice:</strong> Use NDIS-registered or unregistered providers that suit your goals.</li>
              <li><strong>Full Control:</strong> You make the decisions while we handle the financial administration.</li>
              <li><strong>Zero Paperwork:</strong> We manage claims, invoices, budgets, and statements for you.</li>
              <li><strong>Peace of Mind:</strong> Get dedicated support from a plan manager who knows your plan.</li>
            </ul>
          </div>
        </div>
        <div className="inner-content__image">
          <img src="https://res.cloudinary.com/dwpijpsxg/image/upload/v1760764596/Gemini_Generated_Image_icjl9icjl9icjl9i_yarqgl.png" alt="Plan Management" loading="lazy" />
        </div>
      </section>

      <section className="inner-why section--grey section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Expert Auz Plan Management</h2>
        </div>
        <div className="inner-why__grid">
          {whyChoose.map((w, i) => (
            <div className="inner-why__card" key={i}>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-what section">
        <div className="section-header">
          <h2 className="section-title">What We Can Do for You</h2>
        </div>
        <div className="inner-why__grid">
          {whatWeCanDo.map((item, i) => (
            <div className="inner-why__card" key={i}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-steps section">
        <div className="section-header">
          <h2 className="section-title">How to Get Started</h2>
        </div>
        <div className="inner-steps__grid">
          {steps.map((s, i) => (
            <div className="inner-step" key={i}>
              <div className="inner-step__num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-areas section--grey section">
        <div className="section-header">
          <h2 className="section-title">Areas We Serve</h2>
        </div>
        <div className="inner-areas__pills">
          {cities.map((c, i) => <span className="inner-areas__pill" key={i}>{c}</span>)}
        </div>
        <p className="inner-areas__note">No matter where you are — our team is here to make managing your NDIS plan easier.</p>
      </section>

      <section className="inner-faq section">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="inner-faq__list">
          {faqs.map((item, i) => (
            <details className="inner-faq__item" key={i}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="inner-support section--grey section">
        <div className="inner-support__box">
          <h2>Still Have Questions?</h2>
          <p>Our team is here to guide you through setup, plan details, and switching from another provider — quickly and clearly.</p>
          <Link to="/contact" className="btn-primary">Speak To a Plan Manager</Link>
        </div>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Ready to Simplify Your NDIS Journey?</h2>
        <p className="home-cta__desc">Join hundreds of participants who trust Expert Auz Plan Management for transparent, fast, and reliable support.</p>
        <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
      </section>
    </main>
  );
}

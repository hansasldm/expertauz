import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/ServicesInner.css';

const standsOut = [
  { title: 'Real-Time Tracking', desc: 'See exactly where your funds are allocated and track spending as it happens, not weeks later.' },
  { title: 'Proactive Alerts', desc: 'Get notified before budget categories run low so you can adjust your spending plans.' },
  { title: 'Trend Analysis', desc: 'Identify spending patterns and forecast future needs based on your historical data.' },
  { title: 'Goal Alignment', desc: 'Track how your spending aligns with your NDIS goals and make adjustments as needed.' },
  { title: 'Plan Review Ready', desc: 'Comprehensive reports that make your plan review meetings more productive and evidence-based.' },
  { title: 'Expert Interpretation', desc: 'Our plan managers help you understand what the numbers mean for your specific situation.' },
];

const reportingOptions = [
  { title: 'Monthly Statements', desc: 'Detailed breakdown of all transactions, categorized by support type and provider.' },
  { title: 'Goal Progress Reports', desc: 'See how your spending aligns with your NDIS goals and track progress over time.' },
  { title: 'Spending Trends', desc: 'Identify patterns in your expenditure and forecast future budget requirements.' },
  { title: 'Budget Health Check', desc: 'Regular assessment of your budget status with recommendations for optimization.' },
  { title: 'Plan Review Package', desc: 'Comprehensive report prepared specifically for your NDIS plan review meeting.' },
  { title: 'Custom Reports', desc: 'Need specific information? We can create tailored reports to meet your unique requirements.' },
];

const alerts = [
  { title: 'Budget Alert', desc: 'Your Core Supports budget is 80% utilized. $1,040 remaining.' },
  { title: 'Personal Ability', desc: 'Your Capacity Building budget will be exhausted in approximately 2 months based on current spending.' },
  { title: 'Freedom of Choice', desc: 'You have unused funding in Assistive Technology that could be reallocated.' },
];

export default function BudgetTracking() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/thank-you');
      window.scrollTo(0, 0);
    }, 1200);
  };

  return (
    <main>
      <section className="inner-hero">
        <div className="inner-hero__container">
          <h1>Budget Tracking & Reporting</h1>
          <p className="inner-hero__subtitle">Complete Budget Tracking & Reporting</p>
        </div>
      </section>

      <section className="inner-content section">
        <div className="inner-content__text inner-content__text--center">
          <h2>Gain full visibility and control over your NDIS budget with our advanced tracking and reporting system.</h2>
          <p>Stay informed, avoid overspending, and make the most of your funding with clear statements, practical insights, and proactive support from our team.</p>
          <p>At Expert Auz, we help you understand exactly where your budget is going — so you can make confident decisions and keep your plan aligned with your goals.</p>
          <div className="inner-content__cta">
            <Link to="/contact" className="btn-primary">See How It Works</Link>
          </div>
        </div>
      </section>

      <section className="inner-why section--grey section">
        <div className="section-header">
          <h2 className="section-title">Why Our Budget Tracking Stands Out</h2>
          <p className="section-subtitle">We provide more than just numbers – we give you insights and peace of mind</p>
        </div>
        <div className="inner-why__grid">
          {standsOut.map((s, i) => (
            <div className="inner-why__card" key={i}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-steps section">
        <div className="section-header">
          <h2 className="section-title">Comprehensive Reporting Options</h2>
          <p className="section-subtitle">Choose from a range of reports designed to meet your specific needs</p>
        </div>
        <div className="inner-steps__grid inner-steps__grid--reports">
          {reportingOptions.map((ro, i) => (
            <div className="inner-step" key={i}>
              <div className="inner-step__num">{i + 1}</div>
              <h3>{ro.title}</h3>
              <p>{ro.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-areas section--grey section">
        <div className="section-header">
          <h2 className="section-title">Stay Ahead with Proactive Alerts</h2>
        </div>
        <div className="inner-why__grid inner-why__grid--alerts">
          {alerts.map((a, i) => (
            <div className="inner-why__card inner-why__card--alert" key={i}>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-support section">
        <div className="inner-support__box">
          <h2>Seamless Integration with Your NDIS Plan</h2>
          <p>Our budget tracking works alongside your plan management so invoices, claims, reporting, and plan goals stay aligned in one smooth process.</p>
          <p>You get consistent updates, practical recommendations, and the confidence to make informed decisions throughout your plan period.</p>
        </div>
      </section>

      <section className="inner-contact section--grey section">
        <div className="section-header">
          <h2 className="section-title">Request Budget Tracking Support</h2>
          <p className="section-subtitle">Send us your details and we’ll help you get started quickly.</p>
        </div>
        <div className="inner-contact__container">
          <form onSubmit={handleSubmit} className="inner-contact__form">
            <div className="inner-contact__group">
              <label>Your name</label>
              <input required type="text" placeholder="John Doe" />
            </div>
            <div className="inner-contact__group">
              <label>Your email</label>
              <input required type="email" placeholder="john@example.com" />
            </div>
            <div className="inner-contact__group inner-contact__group--full">
              <label>Phone number</label>
              <input required type="tel" placeholder="0400 000 000" />
            </div>
            <div className="inner-contact__group inner-contact__group--full">
              <label>Your message</label>
              <textarea rows="5" placeholder="Tell us what support you need with budget tracking and reporting..."></textarea>
            </div>
            <button disabled={loading} type="submit" className="btn-primary inner-contact__submit">
              {loading ? 'Sending...' : 'Send Request'}
            </button>
          </form>
        </div>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Take Control of Your NDIS Budget Today</h2>
        <p className="home-cta__desc">Get Your Budget Tracking Started with Expert Auz Plan Management.</p>
        <Link to="/contact" className="btn-accent">We're Here to Help</Link>
      </section>
    </main>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/FAQs.css';

const faqs = [
  { q: 'What is NDIS Plan Management?', a: "NDIS Plan Management is a service that helps you handle the financial and administrative side of your NDIS plan. Your Plan Manager (that's us) takes care of paying providers, lodging claims with the NDIA, tracking budgets, and sending you regular spending reports — while you stay in control of your supports." },
  { q: 'Does plan management cost me anything?', a: 'No. There are no out-of-pocket costs. Plan management is completely funded by the NDIS under a specific category in your plan called Improved Life Choices (CB Choice and Control). If your plan includes this category, you\'re automatically eligible for our service.' },
  { q: 'Who is eligible for plan management?', a: "Any NDIS participant can request plan management. If it isn't already in your plan, simply ask your NDIA planner or Local Area Coordinator (LAC) to add Improved Life Choices. Once added, we can start managing your funds right away." },
  { q: 'What are the benefits of using a plan manager?', a: 'Fast, reliable invoice payments (usually within 1–2 business days). Access to both registered and unregistered providers. No paperwork — we handle claims, budgets, and reporting. Regular updates so you always know where your funds stand. Expert support from a dedicated plan manager.' },
  { q: 'Can I still choose my own service providers?', a: 'Absolutely. With plan management, you have full choice and control. You can work with NDIS-registered or unregistered providers — whatever best suits your goals.' },
  { q: 'How fast are payments to my providers?', a: "We pride ourselves on fast, accurate payments. Once an invoice is received and verified, it's usually processed and paid within 1–2 business days. You and your provider receive payment confirmation for full transparency." },
  { q: 'What do I need to get started?', a: 'When registering, we\'ll need: Your full name and NDIS number, a copy of your current NDIS plan, your provider contact details (optional), your consent to manage your plan. That\'s it — our team handles everything else from there.' },
  { q: 'How do you track my budget?', a: "You'll receive monthly budget statements showing your spending by category, total invoices paid, and remaining balance. You can also request real-time updates anytime — we're happy to help you understand exactly how your funds are being used." },
  { q: 'How do you ensure invoices are correct?', a: "Our team carefully reviews every invoice to make sure it meets NDIS pricing guidelines. If something doesn't look right, we contact the provider to clarify before making payment — ensuring your funds are always protected." },
  { q: 'Can I switch from my current plan manager to Expert Auz?', a: "Yes, and it's simple! You can change your plan manager at any time. Just let your current plan manager and NDIA know you'd like to switch to Expert Auz Plan Management, and we'll coordinate everything for you." },
];

export default function FAQs() {
  const [open, setOpen] = useState(null);
  return (
    <main>
      <section className="faq-hero"><div className="faq-hero__container">
        <h1>Frequently Asked Questions (FAQ)</h1>
        <p className="faq-hero__subtitle-main">Helping You Understand Every Part of Your NDIS Plan</p>
        <p className="faq-hero__desc">At Expert Auz Plan Management, we believe knowledge gives you confidence. Here are the most common questions participants ask about NDIS Plan Management — explained clearly and simply.</p>
      </div></section>

      <section className="faq-list section">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Find answers to the most common questions about NDIS Plan Management</p>
        </div>
        <div className="faq-list__container">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? 'faq-item--open' : ''}`} key={i}>
              <button className="faq-item__q" onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <span className="faq-item__icon">{open === i ? '−' : '+'}</span>
              </button>
              <div className="faq-item__a" style={{ maxHeight: open === i ? 300 : 0 }}>
                <p>{f.a}</p>
              </div>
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

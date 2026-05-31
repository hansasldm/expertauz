import { Link } from 'react-router-dom';
import '../styles/Home.css';

const whyChoose = [
    { icon: <i className="fas fa-bolt"></i>, title: 'Fast & Reliable Payments', desc: 'We process provider invoices quickly and accurately — no delays.' },
    { icon: <i className="fas fa-user-tie"></i>, title: 'Dedicated Account Manager', desc: "You'll have one point of contact who knows your plan inside out." },
    { icon: <i className="fas fa-chart-line"></i>, title: 'Smart Budget Tracking', desc: 'Get monthly insights and notifications to stay on top of your NDIS funds.' },
    { icon: <i className="fas fa-search-dollar"></i>, title: 'Full Transparency', desc: 'We help you understand where your funds go — every step of the way.' },
    { icon: <i className="fas fa-globe-asia"></i>, title: 'Nationwide Service', desc: "Whether you're in Sydney, Brisbane, Perth, or Melbourne — we're here for you." },
    { icon: <i className="fas fa-hand-holding-usd"></i>, title: 'No Extra Cost', desc: 'Our plan management service is 100% funded by the NDIS.' },
];

const steps = [
    { num: '01', title: 'Register with Expert Auz', desc: "Fill in our online form or call us directly. We'll guide you through the setup process and paperwork." },
    { num: '02', title: 'Share Your Plan Details With Us', desc: "Provide your NDIS plan copy. We'll review it and set up your account according to your funding categories." },
    { num: '03', title: 'We Handle Your Finances', desc: 'Your providers send invoices directly to us. We validate, process, and pay them within 1–2 business days.' },
    { num: '04', title: 'You Stay in Control Of Budget', desc: 'You receive regular budget summaries and monthly statements to see exactly how your funds are used.' },
];

const benefits = [
    { title: 'Full Control', desc: 'Choose your providers freely without restrictions.' },
    { title: 'No Admin Work', desc: 'We handle all paperwork and claims on your behalf.' },
    { title: 'Financial Clarity', desc: 'Stay informed with detailed reports and budget tracking.' },
    { title: 'Better Compliance', desc: 'Every transaction meets NDIS guidelines and requirements.' },
    { title: 'Professional Support', desc: 'Our experts guide you every step of the way.' },
    { title: 'Peace of Mind', desc: 'Secure, reliable and empathetic support whenever you need it.' },
];

const promises = [
    { title: 'Fast Payments', desc: 'Invoices processed within 1–2 business days.' },
    { title: 'Personal Support', desc: 'Speak directly to a dedicated plan manager.' },
    { title: 'Transparency', desc: 'Receive monthly spending statements and real-time budget updates.' },
    { title: 'Freedom of Choice', desc: 'Use NDIS-registered or unregistered providers.' },
];

const testimonials = [
  { text: 'Expert Auz made my NDIS plan so easy to manage. Payments are fast and communication is great!', name: 'Amanda T.', city: 'Sydney' },
  { text: "I switched to Expert Auz last year — it's been a stress-free experience ever since.", name: 'Michael R.', city: 'Brisbane' },
  { text: 'The team explained everything clearly and guided me through every step. Highly recommend!', name: 'Fatima H.', city: 'Perth' },
];

export default function Home() {
    return (
        <main>
            {/* Hero */}
            <section className="home-hero">
                <div className="home-hero__shapes">
                    <div className="home-hero__shape home-hero__shape--1" />
                    <div className="home-hero__shape home-hero__shape--2" />
                    <div className="home-hero__shape home-hero__shape--3" />
                </div>
                <div className="home-hero__container">
                    <div>
                        <div className="home-hero__badge">
                            <span className="home-hero__badge-dot" /> Registered NDIS Plan Manager
                        </div>
                        <h1 className="home-hero__title">Empowering You to Take <span className="home-hero__title-highlight">Control</span> of Your NDIS Journey</h1>
                        <p className="home-hero__subtitle">We handle your NDIS plan finances with speed, accuracy, and compassion — so you can focus on living life your way.</p>
                        <div className="home-hero__actions">
                            <Link to="/services" className="home-hero__btn home-hero__btn--primary">Explore More →</Link>
                            <Link to="/contact" className="home-hero__btn home-hero__btn--outline">💬 Speak To a Plan Manager</Link>
                        </div>
                    </div>
                    <div className="home-hero__visual">
                        <img src="https://res.cloudinary.com/dwpijpsxg/image/upload/v1760631500/Gemini_Generated_Image_6rz6ki6rz6ki6rz6-fotor-20251016214739_or4w92.png" alt="NDIS Plan Management" className="home-hero__image" loading="lazy" />
                    </div>
                </div>
            </section>

            {/* Simplifying NDIS */}
            <section className="home-intro section">
                <div className="home-intro__container">
                    <div className="home-intro__text">
                        <h2 className="section-title">Simplifying NDIS Plan Management Across Australia</h2>
                        <p>At <strong>Expert Auz Plan Management</strong>, we make your NDIS experience simple, clear, and stress-free. Our team of registered NDIS experts ensures your invoices are paid on time, budgets are tracked accurately, and every dollar of your plan works for you.</p>
                        <p className="home-intro__lead">We're passionate about helping NDIS participants, carers, and families gain confidence in managing their funding — while maintaining full choice and control over services.</p>
                    </div>
                    <div className="home-intro__cards">
                        {[
                            { title: 'Nationwide Service', desc: 'Supporting participants across all Australian states and territories.' },
                            { title: 'NDIS Registered', desc: 'Fully compliant with all NDIS quality and safeguard requirements.' },
                            { title: 'No Out-of-Pocket Costs', desc: 'Our services are fully covered by your NDIS plan.' },
                            { title: 'Expert Team', desc: 'Experienced professionals dedicated to your success.' },
                        ].map((card, i) => (
                            <div className="home-intro__card" key={i}>
                                <h4>{card.title}</h4>
                                <p>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="home-intro__promise-wrap">
                    <h3 className="home-intro__promise-title">Our Promise:</h3>
                    <div className="home-intro__promise-grid">
                        {promises.map((promise, i) => (
                            <div className="home-intro__promise-card" key={i}>
                                <h4>{promise.title}</h4>
                                <p>{promise.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Expert Auz */}
            <section className="home-services section--grey section">
                <div className="section-header">
                    <h2 className="section-title">Why Choose Expert Auz</h2>
                    <p className="section-subtitle">We Do More Than Just Manage Funds — We Care</p>
                </div>
                <div className="home-services__grid">
                    {whyChoose.map((s, i) => (
                        <div className="home-service-card" key={i}>
                            <div className="home-service-card__icon">{s.icon}</div>
                            <h3 className="home-service-card__title">{s.title}</h3>
                            <p className="home-service-card__desc">{s.desc}</p>
                        </div>
                    ))}
                </div>
                <div className="home-services__cta">
                    <p>Switch to Expert Auz Today — It's Quick, Easy & Free</p>
                    <Link to="/about" className="btn-accent">Know More</Link>
                </div>
            </section>

            {/* How Plan Management Works */}
            <section className="home-steps section">
                <div className="section-header">
                    <h2 className="section-title">How Plan Management Works</h2>
                    <p className="section-subtitle">Managing Your Plan in 4 Simple Steps</p>
                </div>

                <div className="home-steps__grid home-steps__grid--redesign">
                    {steps.map((s, i) => (
                        <div className="home-step-card home-step-card--redesign" key={i}>
                            <div className="home-step-card__num">{s.num}</div>
                            <h3 className="home-step-card__title">{s.title}</h3>
                            <p className="home-step-card__desc">{s.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="home-steps__note">
                    <p>With Expert Auz, you make the decisions. We simply make sure everything runs smoothly.</p>
                    <Link to="/how-it-works" className="btn-secondary">Learn More</Link>
                </div>
            </section>

            {/* Benefits */}
            <section className="home-benefits section--grey section">
                <div className="section-header">
                    <h2 className="section-title">Benefits of Choosing Plan Management</h2>
                    <p className="section-subtitle">Why Plan Management is the Smartest Choice</p>
                </div>
                <div className="home-benefits__grid">
                    {benefits.map((b, i) => (
                        <div className="home-benefit-card" key={i}>
                            <h3 className="home-benefit-card__title">
                                <i className="fas fa-check-circle home-benefit-icon"></i> {b.title}
                            </h3>
                            <p className="home-benefit-card__desc">{b.desc}</p>
                        </div>
                    ))}
                </div>
                <p className="home-benefits__tagline">You deserve a Plan Manager who works as hard as you do to reach your goals. Choose Expert Auz — where independence meets simplicity.</p>
            </section>

            {/* Testimonials */}
            <section className="home-testimonials section">
                <div className="section-header">
                    <h2 className="section-title">What Our Participants Say</h2>
                </div>
                <div className="home-testimonials__grid">
                    {testimonials.map((t, i) => (
                        <div className="home-testimonial-card" key={i}>
                            <div className="home-testimonial-card__quote">"</div>
                            <p className="home-testimonial-card__text">{t.text}</p>
                            <div className="home-testimonial-card__name">– {t.name}</div>
                            <div className="home-testimonial-card__city">{t.city}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="home-cta">
                <h2 className="home-cta__title">Ready to Simplify Your NDIS Journey?</h2>
                <p className="home-cta__desc">Join hundreds of participants who trust Expert Auz Plan Management for transparent, fast, and reliable support. Your plan. Your choice. Our expertise.</p>
                <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
            </section>
        </main>
    );
}

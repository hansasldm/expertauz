import { Link } from 'react-router-dom';
import '../styles/About.css';

const values = [
    { title: 'Respect', desc: "We value every individual's journey. We listen, understand, and support your unique goals with empathy and care." },
    { title: 'Integrity', desc: 'We believe in complete transparency. Every payment, transaction, and report is handled with honesty and accuracy.' },
    { title: 'Reliability', desc: 'We pride ourselves on quick responses and fast invoice payments. When we say "1–2 business days," we mean it.' },
    { title: 'Empowerment', desc: "Our goal isn't just to manage your plan — it's to help you understand it, make informed choices, and feel confident." },
];

const whatMakesDifferent = [
    { title: 'Super-Fast Payments', desc: 'Most invoices processed within 1–2 business days.' },
    { title: 'Easy Budget Access', desc: 'Clear, monthly statements that are simple to understand.' },
    { title: 'Personal Guidance', desc: 'Direct access to your own plan manager anytime.' },
    { title: 'Nationwide Reach', desc: 'Supporting participants across all Australian states and territories.' },
    { title: 'No Out-of-Pocket Costs', desc: 'Our services are fully covered by your NDIS plan.' },
    { title: 'Dedicated Support', desc: 'Direct access to your own plan manager anytime.' },
];

const cities = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra'];

export default function About() {
    return (
        <main>
            <section className="about-hero">
                <div className="about-hero__container">
                    <div className="about-hero__content">
                        <div className="about-hero__text">
                            <h1>About Us</h1>
                            <p className="about-hero__subtitle">Empowering Australians to Manage Their NDIS Plans with Confidence</p>
                            <p className="about-hero__desc">We give you the freedom to focus on your goals, while we handle the financial side of your plan.</p>
                        </div>
                        <div className="about-hero__image-wrap">
                            <img src="https://res.cloudinary.com/dwpijpsxg/image/upload/v1760717993/Gemini_Generated_Image_ur0dqsur0dqsur0d-fotor-20251017214922_kprh74.png" alt="About Expert Auz" className="about-hero__image" loading="lazy" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-story section">
                <div className="about-story__container">
                    <div className="about-story__content">
                        <h2 className="section-title">Our Story</h2>
                        <p>Expert Auz Plan Management was founded by a team of professionals who saw a growing need for a more personal, transparent, and reliable plan management experience in the NDIS space.</p>
                        <p>We noticed that many participants were frustrated — invoices weren't paid on time, budgets were unclear, and communication was difficult. So we built a service around what truly matters: <strong>Trust, Efficiency, and Compassion.</strong></p>
                        <p>From day one, our approach has been guided by the belief that every participant deserves a dedicated partner who listens, understands, and acts quickly.</p>
                        <p>Today, we proudly support participants across Sydney, Melbourne, Brisbane, Perth, Adelaide, and beyond — providing the same level of care no matter where you are in Australia.</p>
                    </div>
                </div>
            </section>

            <section className="about-company section--grey section">
                <div className="about-story__container">
                    <div className="about-story__content">
                        <h2 className="section-title">A Little About Our Company</h2>
                        <p>We are a dedicated team of registered NDIS plan managers and experienced accountants. We understand firsthand how crucial a well-managed NDIS plan is to your independence, which is why we are fully devoted to delivering the highest possible standard of service to our participants.</p>
                        <p>Our team is deeply passionate about helping you reach your goals, striving every day to provide the reliable support you need to lead a fulfilling and successful life.</p>
                        <p>With a comprehensive wealth of experience in NDIS plan management and accounting, we are entirely committed to making sure your funds are utilised effectively, your invoices are paid promptly, and your peace of mind is always protected.</p>
                    </div>
                </div>
            </section>

            <section className="about-mission section">
                <div className="about-mission__container">
                    <div className="about-mission__card">
                        <h2>Our Mission</h2>
                        <p>To make NDIS plan management simple, transparent, and stress-free, empowering participants to achieve their goals through better financial clarity and stronger support.</p>
                    </div>
                    <div className="about-mission__card">
                        <h2>Our Vision</h2>
                        <p>A future where every NDIS participant in Australia can manage their plan with confidence, independence, and peace of mind, backed by a team that genuinely cares.</p>
                    </div>
                </div>
            </section>

            <section className="about-values section--grey section">
                <div className="section-header">
                    <h2 className="section-title">Our Core Values</h2>
                    <p className="section-subtitle">These principles guide everything we do at Expert Auz Plan Management</p>
                </div>
                <div className="about-values__grid">
                    {values.map((v, i) => (
                        <div className="about-values__card" key={i}>
                            <h3>{v.title}</h3>
                            <p>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-different section">
                <div className="section-header">
                    <h2 className="section-title">What Makes Us Different</h2>
                </div>
                <div className="about-different__grid">
                    {whatMakesDifferent.map((w, i) => (
                        <div className="about-different__card" key={i}>
                            <h3><i className="fas fa-check-circle" style={{ color: 'var(--secondary-accent)', marginRight: '8px' }}></i> {w.title}</h3>
                            <p>{w.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-reach section--grey section">
                <div className="section-header">
                    <h2 className="section-title">Our Reach</h2>
                    <p className="section-subtitle">We provide plan management services to participants across Australia</p>
                </div>
                <div className="about-reach__pills">
                    {cities.map((c, i) => <span className="about-reach__pill" key={i}>{c}</span>)}
                </div>
                <p className="about-reach__note">No matter where you are — our team is here to make managing your NDIS plan easier.</p>
            </section>

            <section className="home-cta">
                <h2 className="home-cta__title">Ready to Simplify Your NDIS Journey?</h2>
                <p className="home-cta__desc">Join hundreds of participants who trust Expert Auz Plan Management for transparent, fast, and reliable support. Your plan. Your choice. Our expertise.</p>
                <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
            </section>
        </main>
    );
}

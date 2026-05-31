import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/ServicesInner.css';

const features = [
  { title: 'Dedicated Plan Manager', desc: "You'll work with the same plan manager throughout your journey, ensuring consistency and a deep understanding of your needs." },
  { title: 'Direct Communication', desc: "No call centers or automated systems. You'll have direct access to your plan manager when you need assistance." },
  { title: 'Goal-Oriented Planning', desc: 'We help align your NDIS funding with your personal goals and regularly review progress toward achieving them.' },
  { title: 'Personalized Reporting', desc: "You'll work with the same plan manager throughout your journey, ensuring consistency and a deep understanding of your needs." },
  { title: 'Regular Check-ins', desc: "No call centers or automated systems. You'll have direct access to your plan manager when you need assistance." },
  { title: 'Expert Guidance', desc: 'We help align your NDIS funding with your personal goals and regularly review progress toward achieving them.' },
];

export default function PersonalSupport() {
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
          <h1>Personal Support</h1>
          <p className="inner-hero__subtitle">Personal Support Tailored to Your Needs</p>
        </div>
      </section>

      <section className="inner-content inner-content--with-image section">
        <div className="inner-content__text">
          <h2>Our Personal Approach to Plan Management</h2>
          <p>We understand that every NDIS participant has unique goals, challenges, and aspirations. That's why we take the time to get to know you personally and understand your specific needs.</p>
          <p>Our approach is built on three key principles:</p>
          <ul className="inner-content__list">
            <li><strong>Individual Attention:</strong> You'll have a dedicated plan manager who knows your situation and goals.</li>
            <li><strong>Proactive Communication:</strong> We regularly check in with you to ensure your plan is working effectively.</li>
            <li><strong>Empowerment:</strong> We provide the information and support you need to make confident decisions about your supports.</li>
          </ul>
          <p>With our personal support, you're not just another client – you're a valued individual with unique dreams and aspirations that we're committed to helping you achieve.</p>
        </div>
        <div className="inner-content__image">
            <img src="https://res.cloudinary.com/dwpijpsxg/image/upload/v1760765223/Gemini_Generated_Image_1zdhjy1zdhjy1zdh_uccdo2.png" alt="Personal Support" loading="lazy" />
        </div>
      </section>

      <section className="inner-why section--grey section">
        <div className="section-header">
          <h2 className="section-title">Our Personal Support Features</h2>
          <p className="section-subtitle">We go beyond basic plan management to provide truly personalized support</p>
        </div>
        <div className="inner-why__grid">
          {features.map((f, i) => (
            <div className="inner-why__card" key={i}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-contact section">
        <div className="section-header">
          <h2 className="section-title">Request Personal Support</h2>
          <p className="section-subtitle">Tell us about your needs and our team will reach out to help.</p>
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
              <label>How can we help?</label>
              <textarea rows="5" placeholder="Share your support needs..."></textarea>
            </div>
            <button disabled={loading} type="submit" className="btn-primary inner-contact__submit">
              {loading ? 'Sending...' : 'Send Request'}
            </button>
          </form>
        </div>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Get Personal Support Today</h2>
        <p className="home-cta__desc">Ready to experience our personalized approach to NDIS plan management?</p>
        <Link to="/contact" className="btn-accent">Speak To a Plan Manager</Link>
      </section>
    </main>
  );
}

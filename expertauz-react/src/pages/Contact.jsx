import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Contact.css';

const cities = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra'];

export default function Contact() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/thank-you');
      window.scrollTo(0, 0);
    }, 1500);
  };

  return (
    <main>
      <section className="contact-hero">
        <div className="contact-hero__container">
          <h1>Contact Us</h1>
          <p className="contact-hero__breadcrumb">Home / Contact Us</p>
        </div>
      </section>

      <section className="contact-main section">
        <div className="contact-main__container">
          <div className="contact-main__left">
            <h2>How You Can Reach Us</h2>
            <p className="contact-main__desc">We're available Monday to Friday during business hours (AEST). You can contact us by filling out the enquiry form below.</p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form__group">
                <label className="contact-form__label">Your name</label>
                <input required type="text" className="contact-form__input" placeholder="John Doe" />
              </div>
              <div className="contact-form__group">
                <label className="contact-form__label">Your email</label>
                <input required type="email" className="contact-form__input" placeholder="john@example.com" />
              </div>
              <div className="contact-form__group contact-form__group--full">
                <label className="contact-form__label">Subject</label>
                <input required type="text" className="contact-form__input" placeholder="Enquiry regarding plan management" />
              </div>
              <div className="contact-form__group contact-form__group--full">
                <label className="contact-form__label">Your message (optional)</label>
                <textarea rows="5" className="contact-form__textarea" placeholder="How can we help you?"></textarea>
              </div>
              <button disabled={loading} type="submit" className="btn-primary contact-form__submit">
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="contact-main__right">
            <h2 className="contact-info__title">We're Here to Help</h2>
            <div className="contact-info__cards">
              <a href="tel:0404494670" className="contact-info__card">
                <div className="contact-info__icon"><i className="fas fa-phone-alt"></i></div>
                <div>
                  <div className="contact-info__label">Phone</div>
                  <div className="contact-info__value">0404 494 670</div>
                </div>
              </a>
              <a href="mailto:planmanager@expertauz.com.au" className="contact-info__card">
                <div className="contact-info__icon"><i className="fas fa-envelope"></i></div>
                <div>
                  <div className="contact-info__label">Email</div>
                  <div className="contact-info__value">planmanager@expertauz.com.au</div>
                </div>
              </a>
            </div>

            <div className="contact-info__message-box">
              <p>We understand that everyone's situation is unique. When you contact us, we'll take the time to understand your specific needs and match you with the right plan manager. We're committed to providing the highest level of service to all our clients. Looking forward to hearing from you soon!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-bottom section--grey section">
        <div className="section-header">
          <h2 className="section-title" style={{ maxWidth: 800, margin: '0 auto' }}>We're Here to Make Your NDIS Journey Easier</h2>
          <p className="section-subtitle" style={{ maxWidth: 700, margin: '16px auto 0' }}>Whether you're a new participant, a support coordinator, or switching from another plan manager — our friendly team is here to help you every step of the way.</p>
        </div>
      </section>

      <section className="contact-areas section">
        <div className="section-header">
          <h2 className="section-title">Areas We Serve</h2>
          <p className="section-subtitle">We provide NDIS Plan Management services nationwide</p>
        </div>
        <div className="contact-areas__pills">
          {cities.map((c, i) => <span className="contact-areas__pill" key={i}>{c}</span>)}
        </div>
      </section>

      <section className="home-cta">
        <h2 className="home-cta__title">Let's Get Started</h2>
        <p className="home-cta__desc">Ready to simplify your NDIS experience? Switch to Expert Auz Plan Management today — it's quick, free, and completely supported by the NDIS.</p>
        <Link to="/services" className="btn-accent">Know More</Link>
      </section>
    </main>
  );
}

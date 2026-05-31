import { Link } from 'react-router-dom';
import '../styles/ThankYou.css';

export default function ThankYou() {
  return (
    <main className="thankyou-page">
      <div className="thankyou-checkmark">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="thankyou-title">Thank You for Reaching Out!</h1>
      <p className="thankyou-desc">We have received your message and one of our dedicated plan managers will get back to you within 1 business day.</p>
      <div className="thankyou-box">
        <p>In the meantime, you can also reach us directly:</p>
        <div className="thankyou-box__contacts">
          <a href="tel:0404494670">📞 0404 494 670</a>
          <a href="mailto:planmanager@expertauz.com.au">✉️ planmanager@expertauz.com.au</a>
        </div>
      </div>
      <div className="thankyou-actions">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/services" className="btn-secondary">Explore Our Services</Link>
      </div>
      <p className="thankyou-eta">Estimated response time: Within 1 business day</p>
    </main>
  );
}

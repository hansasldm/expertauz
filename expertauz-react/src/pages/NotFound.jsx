import { Link } from 'react-router-dom';
import '../styles/NotFound.css';

export default function NotFound() {
  return (
    <main className="notfound-page">
      <div className="notfound-watermark" aria-hidden="true">404</div>
      <div className="notfound-content">
        <div className="notfound-number">404</div>
        <h1 className="notfound-title">Oops! Page Not Found</h1>
        <p className="notfound-desc">The page you are looking for does not exist or has been moved. Let us get you back on track.</p>
        <div className="notfound-actions">
          <Link to="/" className="btn-primary">Go Back Home</Link>
          <Link to="/contact" className="btn-secondary">Contact Us</Link>
        </div>
        <div className="notfound-links">
          <span>Or explore:</span>
          <Link to="/about">About Us</Link> | <Link to="/services">Our Services</Link> | <Link to="/faqs">FAQs</Link> | <Link to="/how-it-works">How It Works</Link>
        </div>
      </div>
    </main>
  );
}

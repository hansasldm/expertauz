import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__grid">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo">
                        <img src="/ExpertAuz_Logo_Final.png" alt="Expert Auz Logo" className="footer__logo-image" />
                    </Link>
                    <p className="footer__tagline">Empowering Australians with smarter NDIS plan management.</p>
                    <div className="footer__socials">
                        <div className="footer__social-links">
                            <a href="#" className="footer__social-link" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="footer__social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" className="footer__social-link" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                        <img src="/i_love_ndis_badge.png" alt="I Love NDIS" className="footer__ndis-logo" />
                    </div>
                </div>

                <div>
                    <h4 className="footer__heading">Explore Us</h4>
                    <div className="footer__links">
                        <Link to="/">Home</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/services">Our Services</Link>
                        <Link to="/faqs">FAQs</Link>
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/contact">Contact Us</Link>
                    </div>
                </div>

                <div>
                    <h4 className="footer__heading">Contact Us</h4>
                    <div className="footer__contact-info">
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon"><i className="fas fa-phone-alt"></i></span>
                            <a href="tel:0404494670">0404 494 670</a>
                        </div>
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon"><i className="fas fa-envelope"></i></span>
                            <a href="mailto:planmanager@expertauz.com.au">planmanager@expertauz.com.au</a>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="footer__heading">Our Address</h4>
                    <div className="footer__contact-info">
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon"><i className="fas fa-map-marker-alt"></i></span>
                            <span>Inside Auburn Arcade, SUITE 3/75-77 Auburn Rd, Auburn NSW 2144</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                © 2025 All Rights Reserved. Expert Auz Plan Management
            </div>
        </footer>
    );
}

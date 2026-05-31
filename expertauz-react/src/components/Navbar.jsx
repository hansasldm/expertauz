import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setDropdownOpen(false);
    }, [location]);

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [menuOpen]);

    const isActive = (path) => location.pathname === path;
    const isServicesActive = location.pathname.startsWith('/services');

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    <img src="/ExpertAuz_Logo_Final.png" alt="Expert Auz Logo" className="navbar__logo-image" />
                </Link>

                <div className={`navbar__overlay ${menuOpen ? 'navbar__overlay--active' : ''}`} onClick={() => setMenuOpen(false)}></div>

                <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
                    <ul className="navbar__list">
                        <li>
                            <Link to="/" className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}>Home</Link>
                        </li>
                        <li>
                            <Link to="/about" className={`navbar__link ${isActive('/about') ? 'navbar__link--active' : ''}`}>About Us</Link>
                        </li>
                        <li className="navbar__dropdown-wrapper">
                            <Link
                                to="/services"
                                className={`navbar__link navbar__dropdown-trigger ${isServicesActive ? 'navbar__link--active' : ''}`}
                                onClick={(e) => {
                                    if (window.innerWidth <= 768) {
                                        e.preventDefault();
                                        setDropdownOpen(!dropdownOpen);
                                    }
                                }}
                            >
                                Our Services <span className={`navbar__chevron ${dropdownOpen ? 'navbar__chevron--open' : ''}`}>▾</span>
                            </Link>
                            <ul className={`navbar__dropdown ${dropdownOpen ? 'navbar__dropdown--open' : ''}`}>
                                <li><Link to="/services/plan-management" className="navbar__dropdown-link">Plan Management</Link></li>
                                <li><Link to="/services/budget-tracking" className="navbar__dropdown-link">Budget Tracking & Reporting</Link></li>
                                <li><Link to="/services/personal-support" className="navbar__dropdown-link">Personal Support</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link to="/faqs" className={`navbar__link ${isActive('/faqs') ? 'navbar__link--active' : ''}`}>FAQs</Link>
                        </li>
                        <li>
                            <Link to="/how-it-works" className={`navbar__link ${isActive('/how-it-works') ? 'navbar__link--active' : ''}`}>How It Works</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="navbar__link navbar__link--cta">Contact Us</Link>
                        </li>
                    </ul>
                </nav>

                <button
                    className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <span className="navbar__hamburger-line"></span>
                    <span className="navbar__hamburger-line"></span>
                    <span className="navbar__hamburger-line"></span>
                </button>
            </div>
        </header>
    );
}

'use client';
import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <button className="back-to-top" onClick={scrollToTop}>
                <FaArrowUp />
            </button>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <Link href="/" className="logo-text">
                            Appoint<span>y</span>
                        </Link>
                    </div>
                    
                    <nav className="footer-nav">
                        <ul>
                            <li><Link href="/">Browse Specialists</Link></li>
                            <li><Link href="/appointments">My Appointments</Link></li>
                            <li><Link href="/settings">Profile Settings</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                        </ul>
                    </nav>

                    <div className="social-links">
                        <a href="#" className="social-icon"><FaFacebook /></a>
                        <a href="#" className="social-icon"><FaTwitter /></a>
                        <a href="#" className="social-icon"><FaInstagram /></a>
                        <a href="#" className="social-icon"><FaLinkedin /></a>
                    </div>

                    <div className="footer-bottom">
                        <p className="copyright">
                            © {new Date().getFullYear()} <span>Appointy</span>. All rights reserved. 
                            Built for professional wellness and scheduling.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

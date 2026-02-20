import React from 'react';
import './Footer.css';
import logoWhite from '../../assets/logo-white.png';
import { MessageCircle } from 'lucide-react'; // Using MessageCircle as generic WhatsApp icon replacement

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Column 1: Brand */}
                <div className="footer-col brand-col">
                    <img src={logoWhite} alt="Eventshoppe" className="footer-logo" />
                    <p className="footer-tagline">
                        Your trusted partner in creating stress-free, meaningful celebrations. We bring joy to life's important moments.
                    </p>
                </div>

                {/* Column 2: Contact Us */}
                <div className="footer-col">
                    <h3 className="footer-heading">Contact Us</h3>
                    <ul className="footer-links">
                        <li><a href="tel:+918123400066">+91-8123400066</a></li>
                        <li><a href="mailto:hello@eventshoppe.com">hello@eventshoppe.com</a></li>
                        <li><a href="#" aria-label="WhatsApp Us">WhatsApp Us</a></li>
                    </ul>
                </div>

                {/* Column 3: Our Services */}
                <div className="footer-col">
                    <h3 className="footer-heading">Our Services</h3>
                    <ul className="footer-links">
                        <li>Decorations</li>
                        <li>Fun Activities</li>
                        <li>Entertainment Artists</li>
                        <li>Catering</li>
                        <li>Venue Booking</li>
                        <li>Photography & Videography</li>
                    </ul>
                </div>

                {/* Column 4: Service Areas */}
                <div className="footer-col">
                    <h3 className="footer-heading">Service Areas</h3>
                    <ul className="footer-links">
                        <li>Bengaluru</li>
                        <li>Mumbai</li>
                        <li>Delhi NCR</li>
                        <li>Hyderabad</li>
                        <li>Chennai</li>
                        <li>Pune</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2024 Eventshoppe. All rights reserved.</p>
            </div>

            {/* Floating WhatsApp Button */}
            <a href="https://wa.me/918123400066" className="floating-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </footer>
    );
};

export default Footer;

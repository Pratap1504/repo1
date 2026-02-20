import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from '../common/Container';
import Button from '../common/Button';
import './Header.css';

// Importing logo - assuming logo-1 or logo-2 based on background. 
// For white header, colorful logo is best.
import logo from '../../assets/logo-2.png';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogoClick = () => {
        navigate('/');
    };

    return (
        <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
            <Container className="header-container">
                <div className="logo-wrapper" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
                    <img src={logo} alt="Eventshoppe" className="logo" />
                </div>

                <nav className="nav-desktop">
                    <Link to="/#services" className="nav-link">Services</Link>
                    <Link to="/#how-it-works" className="nav-link">How it Works</Link>
                    <Link to="/#reviews" className="nav-link">Reviews</Link>
                    <Button variant="primary" className="header-cta" onClick={() => navigate('/')}>Get Started</Button>
                </nav>
            </Container>
        </header>
    );
};

export default Header;

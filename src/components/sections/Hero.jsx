import React from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import './Hero.css';

import heroImg from '../../assets/hero-illustration.png';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-gradient-overlay"></div>
            <Container className="hero-content">
                <div className="hero-text-content">
                    <h1 className="hero-title">Be present for the moment.</h1>
                    <p className="hero-subtitle">
                        We handle the planning and execution.<br />
                        So you can actually enjoy the celebration.
                    </p>
                    <p className="hero-support-text">
                        No follow-ups. No juggling. No second-guessing.
                    </p>
                    <div className="hero-actions">
                        <Button variant="secondary" className="hero-cta-primary">Explore Services</Button>
                        <Button variant="outline" className="hero-cta-secondary">
                            Speak To Us
                        </Button>
                    </div>
                </div>
            </Container>
            <div className="hero-illustration-wrapper">
                <img src={heroImg} alt="Celebration moment" className="hero-illustration" />
            </div>
        </section>
    );
};

export default Hero;

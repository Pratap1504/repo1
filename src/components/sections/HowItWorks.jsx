import React from 'react';
import Container from '../common/Container';
import './HowItWorks.css';

const steps = [
    {
        number: "01",
        title: "Tell Us What You Have in Mind",
        description: "Share your vision, preferences, and budget. Whether it's a birthday, anniversary, or baby shower we listen to every detail."
    },
    {
        number: "02",
        title: "We Design the Experience",
        description: "Our expert team curates a personalized plan, selecting the perfect vendors, venues, and services to match your vision.",
    },
    {
        number: "03",
        title: "We Bring It to Life",
        description: "Sit back and enjoy. We coordinate everything, ensuring your celebration is flawless, memorable, and stress-free."
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works-section" id="how-it-works">
            <Container>
                <div className="section-header">
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Three simple steps to a perfect event.</p>
                </div>

                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            <div className="step-number">{step.number}</div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default HowItWorks;

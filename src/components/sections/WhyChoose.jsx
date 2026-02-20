import React from 'react';
import { Package, ShieldCheck, Zap, Link, MessageSquareText } from 'lucide-react';
import Container from '../common/Container';
import './WhyChoose.css';

const reasons = [
    {
        icon: <Package size={32} />,
        title: "Convenience",
        description: "Everything you need in one place, saving you time and effort"
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Trust & Assurance",
        description: "Verified vendors and transparent pricing you can rely on"
    },
    {
        icon: <Zap size={32} />,
        title: "Speed",
        description: "Quick responses and efficient planning to meet your timeline"
    },
    {
        icon: <Link size={32} />,
        title: "Cohesion",
        description: "Seamlessly coordinated services for a unified experience"
    },
    {
        icon: <MessageSquareText size={32} />,
        title: "Clarity",
        description: "Clear communication and no hidden surprises"
    }
];

const WhyChoose = () => {
    const [isVisible, setIsVisible] = React.useState(false);
    const sectionRef = React.useRef(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="why-choose-section" id="why-eventshoppe" ref={sectionRef}>
            <Container>
                <div className="section-header">
                    <h2 className="section-title">Why Eventshoppe?</h2>
                    <p className="section-subtitle">A better way to celebrate.</p>
                </div>

                <div className="reasons-grid">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className={`reason-card ${isVisible ? 'animate' : ''}`}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className="reason-icon">{reason.icon}</div>
                            <h3 className="reason-title">{reason.title}</h3>
                            <p className="reason-description">{reason.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default WhyChoose;

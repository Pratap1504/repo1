import React from 'react';
import Container from '../common/Container';
import './Banner.css';

const Banner = ({
    title,
    subtitle,
    children,
    background = 'var(--gradient-main)',
    textColor = 'white',
    className = ''
}) => {
    return (
        <section
            className={`banner-section ${className}`}
            style={{ background, color: textColor }}
        >
            <Container>
                <div className="banner-content">
                    {title && <h2 className="banner-title">{title}</h2>}
                    {subtitle && <p className="banner-subtitle">{subtitle}</p>}
                    {children}
                </div>
            </Container>
        </section>
    );
};

export default Banner;

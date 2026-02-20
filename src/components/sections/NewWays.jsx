import React from 'react';
import Container from '../common/Container';
import './NewWays.css';

import genderRevealBg from '../../assets/gender-reveal-bg.jpg';
import sweet16Bg from '../../assets/sweet-16-bg.jpg';
import saveTheDateBg from '../../assets/save-the-date-bg.jpg';

const waysData = [
    {
        id: 1,
        title: "Gender Reveal",
        tagline: "A creative surprise to share your joy with loved ones.",
        image: genderRevealBg
    },
    {
        id: 2,
        title: "Sweet 16 Celebration",
        tagline: "Marking a milestone with style, fun, and unforgettable memories.",
        image: sweet16Bg
    },
    {
        id: 3,
        title: "Save The Date",
        tagline: "Announce your special day with a unique and personalized experience.",
        image: saveTheDateBg
    }
];

const NewWays = () => {
    return (
        <section className="new-ways-section" id="new-ways">
            <Container>
                <div className="section-header">
                    <h2 className="section-title">New Ways to Celebrate</h2>
                    <p className="section-subtitle">Innovative formats for modern times.</p>
                </div>

                <div className="ways-grid">
                    {waysData.map((way, index) => (
                        <div key={way.id} className={`way-card ${index % 2 !== 0 ? 'reverse' : ''}`}>
                            <div className="way-content">
                                <h3 className="way-title">{way.title}</h3>
                                <p className="way-tagline">{way.tagline}</p>
                            </div>
                            <div className="way-image">
                                <img src={way.image} alt={way.title} />
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default NewWays;

import React, { useRef } from 'react';
import { Play } from 'lucide-react';
import Container from '../common/Container';
import './Moments.css';

import moment1 from '../../assets/moment-1.jpg';
import moment2 from '../../assets/moment-2.jpg';
import moment3 from '../../assets/moment-3.jpg';
import moment4 from '../../assets/moment-4.jpg';
import moment5 from '../../assets/moment-5.jpg';

const moments = [
    {
        id: 1,
        // Wedding/Engagement
        image: moment1,
        title: "Dream Wedding"
    },
    {
        id: 2,
        // Party/Celebration
        image: moment2,
        title: "Birthday Bash"
    },
    {
        id: 3,
        // Kids/Family
        image: moment3,
        title: "Baby Shower"
    },
    {
        id: 4,
        // Anniversary/Couple
        image: moment4,
        title: "Anniversary"
    },
    {
        id: 5,
        // Close up joy
        image: moment5,
        title: "Engagement"
    },
    {
        id: 6,
        // Placeholder for 6th - reusing image 1 temporarily or keep Unsplash?
        // User said "I will provide the image for 6th reel next after this"
        // I will use a placeholder or reuse one for now to avoid broken link logic.
        // Let's reuse moment3 for variety as placeholder.
        image: moment3,
        title: "House Warming"
    }
];

const Moments = () => {
    const scrollContainerRef = useRef(null);

    return (
        <section className="moments-section" id="moments">
            <Container>
                <div className="section-header">
                    <h2 className="section-title">Moments We've Helped Create</h2>
                    <p className="section-subtitle">Real celebrations, real joy</p>
                </div>

                <div className="moments-scroll-container" ref={scrollContainerRef}>
                    {moments.map((moment) => (
                        <div key={moment.id} className="moment-card">
                            <img src={moment.image} alt={moment.title} className="moment-image" />
                            <div className="play-overlay">
                                <div className="play-button">
                                    <Play fill="currentColor" size={24} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Custom scrollbar track visualization is handled via CSS on the container, 
                    but if we needed a detached custom control, we would add it here. 
                    For now, we strictly style the native scrollbar as per standard web practices for "custom scrollbar". */}
            </Container>
        </section>
    );
};

export default Moments;

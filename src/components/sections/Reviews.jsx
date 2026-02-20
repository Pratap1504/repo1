import React from 'react';
import Container from '../common/Container';
import './Reviews.css';

const reviewsData = [
    {
        id: 2,
        name: "Rohit",
        text: "What I liked most was not having to keep checking in. Once we booked, it felt handled."
    },
    {
        id: 3,
        name: "Megha Reddy",
        text: "Planning usually drags on for weeks for me. This didn’t. It was surprisingly straightforward."
    },
    {
        id: 4,
        name: "Kunal",
        text: "Everything showed up the way it was discussed. No last-minute confusion, which really helped."
    },
    {
        id: 5,
        name: "Neha T.",
        text: "I didn’t realise how much mental space planning was taking until it wasn’t anymore."
    },
    {
        id: 6,
        name: "Aakash & Riya",
        text: "The experience felt organised without feeling rigid. That balance mattered to us."
    },
    {
        id: 7,
        name: "Shalini Verma",
        text: "On the day itself, we were just enjoying the moment instead of coordinating things."
    },
    {
        id: 8,
        name: "Varun Das",
        text: "There were fewer decisions than we expected, and that actually made it easier."
    },
    {
        id: 9,
        name: "Pooja N",
        text: "Nothing felt overdone. It was calm, well put together, and exactly what we needed."
    },
    {
        id: 10,
        name: "Siddharth",
        text: "I’d use them again mainly because I didn’t have to manage anything the first time."
    }
];

const Reviews = () => {
    // Duplicate list for infinite scroll effect
    const marqueeList = [...reviewsData, ...reviewsData];

    return (
        <section className="reviews-section" id="reviews">
            <div className="section-header">
                <h2 className="section-title">Client Reviews</h2>
                <p className="section-subtitle">Real experiences. Real relief.</p>
            </div>

            <div className="reviews-marquee-container">
                <div className="reviews-track">
                    {marqueeList.map((review, index) => (
                        <div key={`${review.id}-${index}`} className="review-card">
                            <p className="review-text">“{review.text}”</p>
                            <div className="review-author">
                                <h4>- {review.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;

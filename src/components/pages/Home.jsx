import React from 'react';
import Hero from '../sections/Hero';
import Reviews from '../sections/Reviews';
import Services from '../sections/Services';
import HowItWorks from '../sections/HowItWorks';
import Banner from '../common/Banner';
import Button from '../common/Button';
import WhyChoose from '../sections/WhyChoose';
import Moments from '../sections/Moments';
import NewWays from '../sections/NewWays';
import ContactSection from '../sections/ContactSection';
import Header from '../layout/Header';
import Footer from '../layout/Footer';

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Reviews />
                <Services />
                <HowItWorks />
                <Banner
                    title="One Platform. One Team. A Stress-Free Celebration."
                    subtitle="Everything you need, all in one place. No juggling vendors. No last-minute chaos."
                    background="var(--color-brand-pink)"
                >
                    <div className="banner-actions">
                        <Button variant="primary">Explore Services</Button>
                        <Button variant="secondary">Speak to us</Button>
                    </div>
                </Banner>
                <WhyChoose />
                <Moments />
                <Banner
                    title="Ready to Plan Your Celebration the Easy Way?"
                    subtitle="Let's create something beautiful together. Your perfect celebration is just a conversation away."
                    background="var(--color-brand-orange)"
                >
                    <div className="banner-actions">
                        <Button variant="primary">Explore Services</Button>
                        <Button variant="secondary">Speak to us</Button>
                    </div>
                </Banner>
                <NewWays />
                <Banner
                    title="Let's Get It Sorted."
                    subtitle="Start planning your perfect event today."
                >
                    <div className="banner-actions">
                        <Button variant="primary">Explore Services</Button>
                        <Button variant="secondary">Speak to us</Button>
                    </div>
                </Banner>
                <ContactSection />
            </main>
            <Footer />
        </>
    );
};

export default Home;

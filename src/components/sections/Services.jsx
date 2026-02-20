import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import Container from '../common/Container';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Services.css';

import serviceCategoriesBg from '../../assets/service-categories-bg.jpg';
import celebrationPackagesBg from '../../assets/celebration-packages-bg.jpg';
import planWithAiBg from '../../assets/plan-with-ai-bg.png';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .order('order_index', { ascending: true });

            if (data) {
                setServices(data);
            }
            setLoading(false);
        };

        fetchServices();
    }, []);

    return (
        <section className="services-section" id="services">
            <Container>
                <div className="section-header">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle">Everything you need for your perfect event</p>
                </div>

                <div className="services-grid">
                    {loading ? (
                        <div style={{ textAlign: 'center', gridColumn: 'span 3', padding: '4rem' }}>
                            Loading services...
                        </div>
                    ) : services.length > 0 ? (
                        services.map((service) => (
                            <div key={service.id} className="service-card" style={{ backgroundImage: `url(${service.image_url})` }}>
                                <div className="service-overlay">
                                    <div className="service-content">
                                        <h3 className="service-title">{service.title}</h3>
                                        <p className="service-description">{service.description}</p>

                                        {/* Dynamic Linking Logic */}
                                        {service.external_link ? (
                                            <Link to={service.external_link} className="service-btn">
                                                GET STARTED <ArrowRight size={16} />
                                            </Link>
                                        ) : (
                                            <Link to={`/service-categories?serviceId=${service.id}&title=${encodeURIComponent(service.title)}`} className="service-btn">
                                                GET STARTED <ArrowRight size={16} />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', gridColumn: 'span 3', padding: '4rem' }}>
                            No services found. Add some in the admin panel!
                        </div>
                    )}
                </div>
            </Container>
        </section>
    );
};

export default Services;

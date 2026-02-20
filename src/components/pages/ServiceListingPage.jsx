import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import Container from '../common/Container';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import './ServiceListingPage.css';

const ServiceListingPage = () => {
    const { subCategoryId } = useParams();
    const navigate = useNavigate();

    const [listings, setListings] = useState([]);
    const [subCategoryTitle, setSubCategoryTitle] = useState('Service Providers');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (subCategoryId) {
            fetchListings();
        }
    }, [subCategoryId]);

    const fetchListings = async () => {
        setLoading(true);
        // Fetch sub-category details for title
        const { data: subData } = await supabase
            .from('service_subcategories')
            .select('title')
            .eq('id', subCategoryId)
            .single();

        if (subData) {
            setSubCategoryTitle(subData.title);
        }

        // Fetch listings
        const { data, error } = await supabase
            .from('service_listings')
            .select('*')
            .eq('subcategory_id', subCategoryId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching listings:', error);
        } else {
            setListings(data || []);
        }
        setLoading(false);
    };

    const handleEnquire = (listingName) => {
        const message = `Hi, I am interested in ${listingName} services found on EventShoppe.`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="service-listing-page">
            <Header />
            <div className="page-content">
                <Container>
                    <button onClick={() => navigate(-1)} className="back-btn">
                        <ArrowLeft size={16} /> Back
                    </button>
                    <div className="page-header">
                        <h1>{subCategoryTitle}</h1>
                        <p>Find the best professionals for your event</p>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading listings...</div>
                    ) : (
                        <div className="listings-grid">
                            {listings.length > 0 ? (
                                listings.map((listing) => (
                                    <div key={listing.id} className="listing-card">
                                        <div className="listing-image-container">
                                            <img src={listing.image_url} alt={listing.name} className="listing-image" />
                                            {listing.rating && <div className="listing-rating">⭐ {listing.rating} ({listing.reviews || 0})</div>}
                                        </div>
                                        <div className="listing-content">
                                            <h3 className="listing-name">{listing.name}</h3>
                                            <p className="listing-price">{listing.price}</p>
                                            <p className="listing-location">{listing.location}</p>
                                            <p className="listing-description">{listing.description}</p>

                                            <div className="listing-actions">
                                                <button
                                                    className="action-btn enquire-btn"
                                                    onClick={() => handleEnquire(listing.name)}
                                                >
                                                    <MessageCircle size={18} /> Enquire Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="no-listings">
                                    <p>No listings found for this category yet.</p>
                                </div>
                            )}
                        </div>
                    )}
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default ServiceListingPage;

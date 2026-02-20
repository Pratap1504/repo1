import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import Container from '../common/Container';
import CategorySidebar from '../service-categories/CategorySidebar';
import SubCategoryGrid from '../service-categories/SubCategoryGrid';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { ArrowLeft } from 'lucide-react';
import './ServiceCategoriesPage.css';

const ServiceCategoriesPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const serviceId = searchParams.get('serviceId');
    const serviceTitle = searchParams.get('title') || 'Services';

    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (serviceId) {
            fetchCategories();
        } else {
            setLoading(false);
        }
    }, [serviceId]);

    useEffect(() => {
        if (selectedCategoryId) {
            fetchSubCategories(selectedCategoryId);
        }
    }, [selectedCategoryId]);

    const fetchCategories = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('service_categories')
            .select('*')
            .eq('service_id', serviceId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching categories:', error);
        } else {
            setCategories(data || []);
            if (data && data.length > 0) {
                setSelectedCategoryId(data[0].id);
            }
        }
        setLoading(false);
    };

    const fetchSubCategories = async (categoryId) => {
        const { data, error } = await supabase
            .from('service_subcategories')
            .select('*')
            .eq('category_id', categoryId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching sub-categories:', error);
        } else {
            const formattedSubs = data.map(sub => ({
                id: sub.id,
                title: sub.title,
                description: sub.description,
                image: sub.image_url // Mapping image_url to image prop expected by SubCategoryGrid
            }));
            setSubCategories(formattedSubs || []);
        }
    };

    return (
        <div className="service-categories-page">
            <Header />
            <div className="page-content">
                <Container>
                    <button onClick={() => navigate('/')} className="back-btn" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                        <ArrowLeft size={16} /> Back to Home
                    </button>
                    <div className="page-header">
                        <h1>{serviceTitle}</h1>
                        <p>Explore our wide range of services to plan your perfect event</p>
                    </div>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading categories...</div>
                    ) : categories.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>No categories found for this service.</div>
                    ) : (
                        <div className="split-layout">
                            <CategorySidebar
                                categories={categories}
                                selectedCategory={selectedCategoryId}
                                onSelectCategory={setSelectedCategoryId}
                            />
                            <SubCategoryGrid
                                subCategories={subCategories}
                            />
                        </div>
                    )}
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default ServiceCategoriesPage;

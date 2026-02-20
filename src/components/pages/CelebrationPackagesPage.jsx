import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import Container from '../common/Container';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { ArrowLeft } from 'lucide-react';
import PackageCard from '../celebration-packages/PackageCard';
import './CelebrationPackagesPage.css';

const CelebrationPackagesPage = () => {
    const navigate = useNavigate();
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        setLoading(true);
        // Fetch packages and their included services
        const { data, error } = await supabase
            .from('packages')
            .select(`
                *,
                package_services (*)
            `)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching packages:', error);
        } else {
            // Rename package_services to services to match PackageCard prop type if needed
            const formatted = data.map(pkg => ({
                ...pkg,
                services: pkg.package_services || []
            }));
            setPackages(formatted);
        }
        setLoading(false);
    };

    return (
        <div className="celebration-packages-page">
            <Header />
            <div className="page-content">
                <Container>
                    <button onClick={() => navigate('/')} className="back-btn" style={{ marginBottom: '1rem', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
                        <ArrowLeft size={16} /> Back to Home
                    </button>
                    <div className="page-header">
                        <h1>Celebration Packages</h1>
                        <p>Curated packages for memorable events</p>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading packages...</div>
                    ) : packages.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>
                            <p>No packages available at the moment.</p>
                        </div>
                    ) : (
                        <div className="packages-grid">
                            {packages.map(pkg => (
                                <PackageCard key={pkg.id} packageData={pkg} />
                            ))}
                        </div>
                    )}
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default CelebrationPackagesPage;

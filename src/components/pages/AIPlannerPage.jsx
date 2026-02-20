import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import Container from '../common/Container';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { ArrowLeft, ArrowRight, Check, Sparkles, IndianRupee } from 'lucide-react';
import './AIPlannerPage.css';

const EVENT_TYPES = ['Kids Birthday', 'Teen/adult birthday', 'Anniversary', 'Baby Shower'];
const SERVICE_OPTIONS = ['Decoration', 'Catering', 'Entertainment', 'Cake', 'Tent House', 'Audio & Visual'];
const GUEST_OPTIONS = ['10', '25', '50', '100', 'Manual entry'];
const BUDGET_OPTIONS = ['Under 25k', 'Under 50k', 'Under 1L', 'Under 1.5L', 'Custom budget'];

const DEFAULT_ALLOCATIONS = {
    'Catering': 40,
    'Decoration': 25,
    'Entertainment': 15,
    'Cake': 5,
    'Tent House': 10,
    'Audio & Visual': 5
};

const AIPlannerPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        eventType: '',
        services: [],
        guests: '',
        customGuests: '',
        totalBudget: '',
        customBudget: '',
        breakdown: {}
    });
    const [recommendations, setRecommendations] = useState({ packages: [], services: [] });
    const [loading, setLoading] = useState(false);

    // Initial breakdown when services or budget changes
    useEffect(() => {
        if (step === 5) {
            calculateInitialBreakdown();
        }
    }, [step]);

    const calculateInitialBreakdown = () => {
        const budgetValue = getBudgetValue();
        const selectedServices = formData.services;

        // Filter default allocations for only selected services
        const selectedAllocations = {};
        let totalWeight = 0;
        selectedServices.forEach(s => {
            totalWeight += DEFAULT_ALLOCATIONS[s] || 10;
        });

        const newBreakdown = {};
        selectedServices.forEach(s => {
            const weight = DEFAULT_ALLOCATIONS[s] || 10;
            const percentage = Math.round((weight / totalWeight) * 100);
            newBreakdown[s] = {
                percentage: percentage,
                amount: Math.round((percentage / 100) * budgetValue)
            };
        });

        setFormData(prev => ({ ...prev, breakdown: newBreakdown }));
    };

    const getBudgetValue = () => {
        if (formData.totalBudget === 'Custom budget') return parseInt(formData.customBudget) || 0;
        if (formData.totalBudget === 'Under 25k') return 25000;
        if (formData.totalBudget === 'Under 50k') return 50000;
        if (formData.totalBudget === 'Under 1L') return 100000;
        if (formData.totalBudget === 'Under 1.5L') return 150000;
        return 0;
    };

    const handleServiceToggle = (service) => {
        setFormData(prev => {
            const services = prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service];
            return { ...prev, services };
        });
    };

    const updateBreakdown = (service, newPercentage) => {
        setFormData(prev => {
            const budgetValue = getBudgetValue();
            const newBreakdown = { ...prev.breakdown };
            newBreakdown[service] = {
                percentage: parseInt(newPercentage),
                amount: Math.round((newPercentage / 100) * budgetValue)
            };
            return { ...prev, breakdown: newBreakdown };
        });
    };

    const fetchRecommendations = async () => {
        setLoading(true);
        setStep(6); // Move to results step

        try {
            // 1. Fetch Packages matching event type
            const { data: pkgData } = await supabase
                .from('packages')
                .select('*')
                .contains('tags', [formData.eventType]);

            // 2. Fetch Services matching selected types
            const { data: serviceData } = await supabase
                .from('services')
                .select('*')
                .in('ai_category', formData.services);

            setRecommendations({
                packages: pkgData || [],
                services: serviceData || []
            });
        } catch (error) {
            console.error('Error fetching recommendations:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="wizard-step">
                        <h2>What type of event are you planning?</h2>
                        <p className="step-desc">Select the category that best describes your celebration.</p>
                        <div className="options-grid">
                            {EVENT_TYPES.map(type => (
                                <div
                                    key={type}
                                    className={`option-card ${formData.eventType === type ? 'selected' : ''}`}
                                    onClick={() => setFormData({ ...formData, eventType: type })}
                                >
                                    {type}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="wizard-step">
                        <h2>Which services do you want included?</h2>
                        <p className="step-desc">Pick all the services you need for your event.</p>
                        <div className="options-grid">
                            {SERVICE_OPTIONS.map(service => (
                                <div
                                    key={service}
                                    className={`option-card ${formData.services.includes(service) ? 'selected' : ''}`}
                                    onClick={() => handleServiceToggle(service)}
                                >
                                    {service}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="wizard-step">
                        <h2>How many guests are expected?</h2>
                        <p className="step-desc">A rough estimate helps us suggest the best options.</p>
                        <div className="options-grid">
                            {GUEST_OPTIONS.map(option => (
                                <div
                                    key={option}
                                    className={`option-card ${formData.guests === option ? 'selected' : ''}`}
                                    onClick={() => setFormData({ ...formData, guests: option })}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                        {formData.guests === 'Manual entry' && (
                            <div className="budget-input-wrapper">
                                <input
                                    type="number"
                                    placeholder="Enter number of guests"
                                    value={formData.customGuests}
                                    onChange={e => setFormData({ ...formData, customGuests: e.target.value })}
                                />
                            </div>
                        )}
                    </div>
                );
            case 4:
                return (
                    <div className="wizard-step">
                        <h2>What's your total budget?</h2>
                        <p className="step-desc">Set a budget range for your celebration.</p>
                        <div className="options-grid">
                            {BUDGET_OPTIONS.map(option => (
                                <div
                                    key={option}
                                    className={`option-card ${formData.totalBudget === option ? 'selected' : ''}`}
                                    onClick={() => setFormData({ ...formData, totalBudget: option })}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                        {formData.totalBudget === 'Custom budget' && (
                            <div className="budget-input-wrapper">
                                <IndianRupee size={24} />
                                <input
                                    type="number"
                                    placeholder="Enter your budget"
                                    value={formData.customBudget}
                                    onChange={e => setFormData({ ...formData, customBudget: e.target.value })}
                                />
                            </div>
                        )}
                    </div>
                );
            case 5:
                return (
                    <div className="wizard-step">
                        <h2>Budget Breakdown</h2>
                        <p className="step-desc">We've allocated your ₹{getBudgetValue().toLocaleString()} budget based on common industry standards. Feel free to adjust it!</p>
                        <div className="breakdown-list">
                            {Object.entries(formData.breakdown).map(([service, data]) => (
                                <div key={service} className="breakdown-item">
                                    <div className="item-header">
                                        <span className="item-name">{service}</span>
                                        <span className="item-amount">₹{data.amount.toLocaleString()}</span>
                                    </div>
                                    <div className="slider-container">
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={data.percentage}
                                            onChange={(e) => updateBreakdown(service, e.target.value)}
                                        />
                                        <span className="percentage-label">{data.percentage}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 6:
                return (
                    <div className="wizard-step results-view">
                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <Sparkles size={48} color="var(--color-brand-orange)" style={{ marginBottom: '1rem' }} />
                            <h2>Your Personalized Event Plan</h2>
                            <p>Based on your budget of ₹{getBudgetValue().toLocaleString()}, here are our top recommendations.</p>
                        </div>

                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '4rem' }}>Finding the best matches...</div>
                        ) : (
                            <div className="recommendations-section">
                                {recommendations.packages.length > 0 && (
                                    <>
                                        <h3>Recommended Packages</h3>
                                        <div className="results-grid" style={{ marginBottom: '4rem' }}>
                                            {recommendations.packages.map(pkg => (
                                                <div key={pkg.id} className="service-match-card">
                                                    <div className="match-content">
                                                        <h4 className="match-title">{pkg.name}</h4>
                                                        <p className="match-desc" style={{ fontSize: '0.9rem', color: '#666' }}>{pkg.description}</p>
                                                        <div style={{ marginTop: '1rem', fontWeight: '700', color: 'var(--color-brand-orange)' }}>₹{pkg.price}</div>
                                                        <Link to="/celebration-packages" className="match-btn">View Details <ArrowRight size={16} /></Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                <h3>Matching Services</h3>
                                <div className="results-grid">
                                    {recommendations.services.map(service => (
                                        <div key={service.id} className="service-match-card">
                                            <img src={service.image_url} alt={service.title} className="match-image" />
                                            <div className="match-content">
                                                <h4 className="match-title">{service.title}</h4>
                                                <p className="match-desc" style={{ fontSize: '0.9rem', color: '#666' }}>{service.description}</p>
                                                <Link to={`/service-categories?serviceId=${service.id}&title=${encodeURIComponent(service.title)}`} className="match-btn">
                                                    Explore <ArrowRight size={16} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {recommendations.services.length === 0 && recommendations.packages.length === 0 && (
                                    <div style={{ textAlign: 'center', padding: '4rem', background: '#f8f9fa', borderRadius: '12px' }}>
                                        <p>We couldn't find exact matches for your criteria. Try adjusting your services or budget!</p>
                                        <button onClick={() => setStep(1)} className="btn-next" style={{ marginTop: '1rem' }}>Start Over</button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    const isNextDisabled = () => {
        if (step === 1) return !formData.eventType;
        if (step === 2) return formData.services.length === 0;
        if (step === 3) return !formData.guests || (formData.guests === 'Manual entry' && !formData.customGuests);
        if (step === 4) return !formData.totalBudget || (formData.totalBudget === 'Custom budget' && !formData.customBudget);
        return false;
    };

    return (
        <div className="ai-planner-page">
            <Header />
            <div className="page-content">
                <Container>
                    <button onClick={() => step === 6 ? setStep(5) : step === 1 ? navigate('/') : setStep(step - 1)} className="back-btn" style={{ marginBottom: '2rem', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
                        <ArrowLeft size={16} /> {step === 1 ? 'Back to Home' : 'Previous Step'}
                    </button>

                    <div className="planner-container">
                        {step < 6 && (
                            <div className="step-indicator">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className={`step-dot ${step === i ? 'active' : step > i ? 'completed' : ''}`}>
                                        {step > i ? <Check size={16} /> : i}
                                    </div>
                                ))}
                            </div>
                        )}

                        {renderStep()}

                        {step < 5 && (
                            <div className="wizard-actions">
                                <div></div>
                                <button
                                    className="btn-next"
                                    onClick={() => setStep(step + 1)}
                                    disabled={isNextDisabled()}
                                >
                                    Continue <ArrowRight size={18} style={{ verticalAlign: 'middle', marginLeft: '0.5rem' }} />
                                </button>
                            </div>
                        )}

                        {step === 5 && (
                            <div className="wizard-actions">
                                <button className="btn-prev" onClick={() => setStep(4)}>Change Budget</button>
                                <button className="btn-next" onClick={fetchRecommendations}>
                                    View Recommendation <Sparkles size={18} style={{ verticalAlign: 'middle', marginLeft: '0.5rem' }} />
                                </button>
                            </div>
                        )}
                    </div>
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default AIPlannerPage;

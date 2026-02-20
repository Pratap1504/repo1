import React from 'react';
import { MessageCircle } from 'lucide-react';
import './PackageCard.css';

const PackageCard = ({ packageData }) => {

    const handleEnquire = () => {
        const message = `Hi, I am interested in the ${packageData.name} (Price: ₹${packageData.price}) found on EventShoppe.`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="package-card">
            <div className="package-services">
                <h4 className="services-heading">Included Services</h4>
                <div className="services-grid-mini">
                    {packageData.services.map((service, index) => (
                        <div key={index} className="mini-service-item">
                            <img src={service.image_url} alt={service.name} className="mini-service-image" />
                            <span className="mini-service-name">{service.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="package-details">
                <h3 className="package-name">{packageData.name}</h3>
                <p className="package-description">{packageData.description}</p>
                <div className="package-footer">
                    <span className="package-cost">₹{packageData.price}</span>
                    <button className="package-enquire-btn" onClick={handleEnquire}>
                        <MessageCircle size={18} /> Enquire Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PackageCard;

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './SubCategoryGrid.css';

const SubCategoryGrid = ({ subCategories }) => {
    return (
        <div className="subcategory-grid">
            {subCategories.map((sub) => (
                <div key={sub.id} className="subcategory-card">
                    <div className="card-image-container">
                        <img src={sub.image} alt={sub.title} className="card-image" />
                    </div>
                    <div className="card-content">
                        <h3 className="card-title">{sub.title}</h3>
                        <p className="card-description">{sub.description}</p>
                        <Link to={`/service-listing/${sub.id}`} className="card-btn">
                            Explore <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SubCategoryGrid;

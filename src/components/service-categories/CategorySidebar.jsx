import React from 'react';
import './CategorySidebar.css';

const CategorySidebar = ({ categories, selectedCategory, onSelectCategory }) => {
    return (
        <aside className="category-sidebar">
            <h3 className="sidebar-title">Categories</h3>
            <div className="category-list">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => onSelectCategory(category.id)}
                    >
                        <span className="category-icon">
                            {category.icon && category.icon.startsWith('http') ? (
                                <img src={category.icon} alt={category.name} className="sidebar-category-img" />
                            ) : (
                                category.icon
                            )}
                        </span>
                        <span className="category-name">{category.name}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
};

export default CategorySidebar;

import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import SubCategoryManager from './SubCategoryManager';
import './ServicesManager.css';

const CategoryManager = ({ serviceId, serviceName, onBack }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({ name: '', icon: '' });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (serviceId) {
            fetchCategories();
        }
    }, [serviceId]);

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
        }
        setLoading(false);
    };

    const handleImageUpload = async (file) => {
        if (!file) return null;
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `category-${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('service-images')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from('service-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure? This will delete all sub-categories and listings under it.')) return;

        const { error } = await supabase
            .from('service_categories')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Error deleting category: ' + error.message);
        } else {
            setCategories(categories.filter(cat => cat.id !== id));
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setUploading(true);

        try {
            let iconUrl = currentCategory.icon;
            if (imageFile) {
                iconUrl = await handleImageUpload(imageFile);
            }

            const categoryData = {
                service_id: serviceId,
                name: currentCategory.name,
                icon: iconUrl
            };

            if (currentCategory.id) {
                const { error } = await supabase
                    .from('service_categories')
                    .update(categoryData)
                    .eq('id', currentCategory.id);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('service_categories')
                    .insert([categoryData]);
                if (error) throw error;
            }
            fetchCategories();
            setIsEditing(false);
            setCurrentCategory({ name: '', icon: '' });
            setImageFile(null);
        } catch (error) {
            alert('Error saving category: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    if (selectedCategory) {
        return (
            <SubCategoryManager
                categoryId={selectedCategory.id}
                categoryName={selectedCategory.name}
                onBack={() => setSelectedCategory(null)}
            />
        );
    }

    return (
        <div className="services-manager">
            <div className="manager-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="icon-btn" onClick={onBack} title="Back to Services">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h2 style={{ marginBottom: '0.2rem' }}>{serviceName} Categories</h2>
                        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Manage categories for {serviceName}</span>
                    </div>
                </div>
                <button className="add-btn" onClick={() => { setCurrentCategory({ name: '', icon: '' }); setIsEditing(true); }}>
                    <Plus size={20} /> Add Category
                </button>
            </div>

            {loading ? (
                <p>Loading categories...</p>
            ) : (
                <div className="services-list">
                    {categories.length === 0 ? (
                        <p className="no-data">No categories found. Add one to get started!</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '60px' }}>Icon</th>
                                    <th>Name</th>
                                    <th>Sub-Categories</th>
                                    <th style={{ width: '150px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map(cat => (
                                    <tr key={cat.id}>
                                        <td style={{ textAlign: 'center' }}>
                                            {cat.icon && cat.icon.startsWith('http') ? (
                                                <img 
                                                    src={cat.icon} 
                                                    alt={cat.name} 
                                                    className="table-thumb" 
                                                    style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                />
                                            ) : (
                                                <span style={{ fontSize: '1.5rem' }}>{cat.icon || '📁'}</span>
                                            )}
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: '500' }}>{cat.name}</div>
                                        </td>
                                        <td>
                                            <button className="icon-btn" onClick={() => setSelectedCategory(cat)} title="Manage Sub-Categories" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <Layers size={16} /> Manage Content
                                                <ArrowRight size={14} />
                                            </button>
                                        </td>
                                        <td className="actions-cell">
                                            <button className="icon-btn edit" onClick={() => { setCurrentCategory(cat); setIsEditing(true); }}>
                                                <Edit size={18} />
                                            </button>
                                            <button className="icon-btn delete" onClick={() => handleDelete(cat.id)}>
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {isEditing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>{currentCategory.id ? 'Edit Category' : 'Add Category'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Category Name</label>
                                <input
                                    type="text"
                                    value={currentCategory.name}
                                    onChange={e => setCurrentCategory({ ...currentCategory, name: e.target.value })}
                                    required
                                    placeholder="e.g. Decor, Photography"
                                />
                            </div>
                             <div className="form-group">
                                 <label>Icon (Emoji or Image)</label>
                                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                     <input
                                         type="text"
                                         value={currentCategory.icon && !currentCategory.icon.startsWith('http') ? currentCategory.icon : ''}
                                         onChange={e => {
                                             setCurrentCategory({ ...currentCategory, icon: e.target.value });
                                             setImageFile(null);
                                         }}
                                         placeholder="Enter emoji (e.g. 🎨)"
                                         maxLength={5}
                                         className="emoji-input"
                                     />
                                     
                                     <div className="image-upload-section">
                                         <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#666' }}>OR upload an image:</p>
                                         <input
                                             type="file"
                                             accept="image/*"
                                             onChange={e => {
                                                 setImageFile(e.target.files[0]);
                                                 // Don't clear currentCategory.icon yet, we handle it on save
                                             }}
                                         />
                                     </div>

                                     {(imageFile || (currentCategory.icon && currentCategory.icon.startsWith('http'))) && (
                                         <div className="image-preview" style={{ marginTop: '0.5rem' }}>
                                             <img
                                                 src={imageFile ? URL.createObjectURL(imageFile) : currentCategory.icon}
                                                 alt="Preview"
                                                 style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #ddd' }}
                                             />
                                         </div>
                                     )}
                                 </div>
                                 <div className="helper-text">Pick an emoji or upload an image to represent this category</div>
                             </div>
                             <div className="modal-actions">
                                 <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                                 <button type="submit" className="save-btn" disabled={uploading}>
                                     <Save size={18} /> {uploading ? 'Saving...' : (currentCategory.id ? 'Save Changes' : 'Save Category')}
                                 </button>
                             </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryManager;

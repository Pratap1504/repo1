import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, ArrowLeft, ArrowRight, List } from 'lucide-react';
import ListingManager from './ListingManager';
import './ServicesManager.css';

const SubCategoryManager = ({ categoryId, categoryName, onBack }) => {
    const [subCategories, setSubCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentSub, setCurrentSub] = useState({ title: '', description: '', image_url: '' });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [selectedSub, setSelectedSub] = useState(null);

    useEffect(() => {
        if (categoryId) {
            fetchSubCategories();
        }
    }, [categoryId]);

    const fetchSubCategories = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('service_subcategories')
            .select('*')
            .eq('category_id', categoryId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching sub-categories:', error);
        } else {
            setSubCategories(data || []);
        }
        setLoading(false);
    };

    const handleImageUpload = async (file) => {
        if (!file) return null;
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `subcat-${fileName}`;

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
        if (!window.confirm('Are you sure? This will delete all listings under this sub-category.')) return;
        const { error } = await supabase.from('service_subcategories').delete().eq('id', id);
        if (!error) {
            setSubCategories(subCategories.filter(sub => sub.id !== id));
        } else {
            alert('Error deleting sub-category: ' + error.message);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let imageUrl = currentSub.image_url;
            if (imageFile) {
                imageUrl = await handleImageUpload(imageFile);
            }

            const subData = {
                category_id: categoryId,
                title: currentSub.title,
                description: currentSub.description,
                image_url: imageUrl
            };

            if (currentSub.id) {
                const { error } = await supabase.from('service_subcategories').update(subData).eq('id', currentSub.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('service_subcategories').insert([subData]);
                if (error) throw error;
            }
            fetchSubCategories();
            setIsEditing(false);
            setCurrentSub({ title: '', description: '', image_url: '' });
            setImageFile(null);
        } catch (error) {
            alert('Error saving sub-category: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    if (selectedSub) {
        return (
            <ListingManager
                subCategoryId={selectedSub.id}
                subCategoryName={selectedSub.title}
                onBack={() => setSelectedSub(null)}
            />
        );
    }

    return (
        <div className="services-manager">
            <div className="manager-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="icon-btn" onClick={onBack} title="Back to Categories">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h2 style={{ marginBottom: '0.2rem' }}>{categoryName} Sub-Categories</h2>
                        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Manage sub-content for {categoryName}</span>
                    </div>
                </div>
                <button className="add-btn" onClick={() => { setCurrentSub({ title: '', description: '', image_url: '' }); setImageFile(null); setIsEditing(true); }}>
                    <Plus size={20} /> Add Sub-Category
                </button>
            </div>

            {loading ? (
                <p>Loading sub-categories...</p>
            ) : (
                <div className="services-list">
                    {subCategories.length === 0 ? (
                        <p className="no-data">No sub-categories found. Add one to get started!</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Manage Content</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subCategories.map(sub => (
                                    <tr key={sub.id}>
                                        <td>
                                            <img src={sub.image_url} alt={sub.title} className="table-thumb" />
                                        </td>
                                        <td>{sub.title}</td>
                                        <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sub.description}</td>
                                        <td>
                                            <button className="icon-btn" onClick={() => setSelectedSub(sub)} title="Manage Listings" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <List size={16} /> Manage Listings
                                                <ArrowRight size={14} />
                                            </button>
                                        </td>
                                        <td className="actions-cell">
                                            <button className="icon-btn edit" onClick={() => { setCurrentSub(sub); setIsEditing(true); }}>
                                                <Edit size={18} />
                                            </button>
                                            <button className="icon-btn delete" onClick={() => handleDelete(sub.id)}>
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
                            <h3>{currentSub.id ? 'Edit Sub-Category' : 'Add Sub-Category'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    type="text"
                                    value={currentSub.title}
                                    onChange={e => setCurrentSub({ ...currentSub, title: e.target.value })}
                                    required
                                    maxLength={50}
                                />
                                <div className="helper-text">{currentSub.title.length}/50 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={currentSub.description}
                                    onChange={e => setCurrentSub({ ...currentSub, description: e.target.value })}
                                    required
                                    maxLength={200}
                                />
                                <div className="helper-text">{currentSub.description.length}/200 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Image</label>
                                <div className="file-input-wrapper">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setImageFile(e.target.files[0])}
                                    />
                                </div>
                                {(imageFile || currentSub.image_url) && (
                                    <div className="image-preview">
                                        <img
                                            src={imageFile ? URL.createObjectURL(imageFile) : currentSub.image_url}
                                            alt="Preview"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                                <button type="submit" className="save-btn" disabled={uploading}>
                                    <Save size={18} /> {uploading ? 'Serving...' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubCategoryManager;

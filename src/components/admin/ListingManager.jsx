import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, ArrowLeft } from 'lucide-react';
import './ServicesManager.css';

const ListingManager = ({ subCategoryId, subCategoryName, onBack }) => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentListing, setCurrentListing] = useState({
        name: '', description: '', price: '', image_url: '', location: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (subCategoryId) {
            fetchListings();
        }
    }, [subCategoryId]);

    const fetchListings = async () => {
        setLoading(true);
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

    const handleImageUpload = async (file) => {
        if (!file) return null;
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `listing-${fileName}`;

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
        if (!window.confirm('Are you sure you want to delete this listing?')) return;
        const { error } = await supabase.from('service_listings').delete().eq('id', id);
        if (!error) {
            setListings(listings.filter(item => item.id !== id));
        } else {
            alert('Error deleting listing: ' + error.message);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let imageUrl = currentListing.image_url;
            if (imageFile) {
                imageUrl = await handleImageUpload(imageFile);
            }

            const listingData = {
                subcategory_id: subCategoryId,
                name: currentListing.name,
                description: currentListing.description,
                price: currentListing.price,
                location: currentListing.location,
                image_url: imageUrl
            };

            if (currentListing.id) {
                const { error } = await supabase.from('service_listings').update(listingData).eq('id', currentListing.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('service_listings').insert([listingData]);
                if (error) throw error;
            }
            fetchListings();
            setIsEditing(false);
            setCurrentListing({ name: '', description: '', price: '', image_url: '', location: '' });
            setImageFile(null);
        } catch (error) {
            alert('Error saving listing: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="services-manager">
            <div className="manager-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="icon-btn" onClick={onBack} title="Back to Sub-Categories">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h2 style={{ marginBottom: '0.2rem' }}>{subCategoryName} Listings</h2>
                        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Manage listings for {subCategoryName}</span>
                    </div>
                </div>
                <button className="add-btn" onClick={() => {
                    setCurrentListing({ name: '', description: '', price: '', image_url: '', location: '' });
                    setImageFile(null);
                    setIsEditing(true);
                }}>
                    <Plus size={20} /> Add Listing
                </button>
            </div>

            {loading ? (
                <p>Loading listings...</p>
            ) : (
                <div className="services-list">
                    {listings.length === 0 ? (
                        <p className="no-data">No listings found. Add one to get started!</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listings.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <img src={item.image_url} alt={item.name} className="table-thumb" />
                                        </td>
                                        <td>{item.name}</td>
                                        <td>{item.price}</td>
                                        <td>{item.location}</td>
                                        <td className="actions-cell">
                                            <button className="icon-btn edit" onClick={() => { setCurrentListing(item); setIsEditing(true); }}>
                                                <Edit size={18} />
                                            </button>
                                            <button className="icon-btn delete" onClick={() => handleDelete(item.id)}>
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
                            <h3>{currentListing.id ? 'Edit Listing' : 'Add Listing'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    value={currentListing.name}
                                    onChange={e => setCurrentListing({ ...currentListing, name: e.target.value })}
                                    required
                                    maxLength={50}
                                />
                                <div className="helper-text">{currentListing.name.length}/50 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={currentListing.description}
                                    onChange={e => setCurrentListing({ ...currentListing, description: e.target.value })}
                                    required
                                    maxLength={300}
                                />
                                <div className="helper-text">{currentListing.description.length}/300 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Price</label>
                                <input
                                    type="text"
                                    value={currentListing.price}
                                    onChange={e => setCurrentListing({ ...currentListing, price: e.target.value })}
                                    placeholder="e.g. $500 / event"
                                />
                            </div>
                            <div className="form-group">
                                <label>Location</label>
                                <input
                                    type="text"
                                    value={currentListing.location}
                                    onChange={e => setCurrentListing({ ...currentListing, location: e.target.value })}
                                    placeholder="e.g. New York, NY"
                                />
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
                                {(imageFile || currentListing.image_url) && (
                                    <div className="image-preview">
                                        <img
                                            src={imageFile ? URL.createObjectURL(imageFile) : currentListing.image_url}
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

export default ListingManager;

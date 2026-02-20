import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, ArrowLeft } from 'lucide-react';
import './ServicesManager.css';

const PackageServiceManager = ({ packageId, packageName, onBack }) => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentService, setCurrentService] = useState({ name: '', image_url: '' });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (packageId) {
            fetchPackageServices();
        }
    }, [packageId]);

    const fetchPackageServices = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('package_services')
            .select('*')
            .eq('package_id', packageId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching package services:', error);
        } else {
            setServices(data || []);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to remove this service from the package?')) return;

        const { error } = await supabase
            .from('package_services')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Error deleting service: ' + error.message);
        } else {
            setServices(services.filter(s => s.id !== id));
        }
    };

    const handleImageUpload = async (file) => {
        if (!file) return null;
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `packages/${packageId}/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('service-images')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from('service-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let imageUrl = currentService.image_url;
            if (imageFile) {
                imageUrl = await handleImageUpload(imageFile);
            }

            if (currentService.id) {
                const { error } = await supabase
                    .from('package_services')
                    .update({
                        name: currentService.name,
                        image_url: imageUrl
                    })
                    .eq('id', currentService.id);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('package_services')
                    .insert([{
                        package_id: packageId,
                        name: currentService.name,
                        image_url: imageUrl
                    }]);
                if (error) throw error;
            }

            fetchPackageServices();
            setIsEditing(false);
            setCurrentService({ name: '', image_url: '' });
            setImageFile(null);
        } catch (error) {
            alert('Error saving service: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const openEditModal = (service) => {
        setCurrentService(service || { name: '', image_url: '' });
        setImageFile(null);
        setIsEditing(true);
    };

    return (
        <div className="services-manager">
            <div className="manager-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="icon-btn" onClick={onBack} title="Back to Packages">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h2 style={{ marginBottom: '0.2rem' }}>{packageName} - Included Services</h2>
                        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Manage items included in this package</span>
                    </div>
                </div>
                <button className="add-btn" onClick={() => openEditModal(null)}>
                    <Plus size={20} /> Add Service Item
                </button>
            </div>

            {loading ? (
                <p>Loading items...</p>
            ) : (
                <div className="services-list">
                    {services.length === 0 ? (
                        <p className="no-data">No items added to this package yet.</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Service Name</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map(service => (
                                    <tr key={service.id}>
                                        <td>
                                            <img src={service.image_url} alt={service.name} className="table-thumb" />
                                        </td>
                                        <td>{service.name}</td>
                                        <td className="actions-cell">
                                            <button className="icon-btn edit" onClick={() => openEditModal(service)}>
                                                <Edit size={18} />
                                            </button>
                                            <button className="icon-btn delete" onClick={() => handleDelete(service.id)}>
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
                            <h3>{currentService.id ? 'Edit Item' : 'Add Item to Package'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Item Name</label>
                                <input
                                    type="text"
                                    value={currentService.name}
                                    onChange={e => setCurrentService({ ...currentService, name: e.target.value })}
                                    required
                                    placeholder="e.g. Venue Decoration"
                                />
                            </div>
                            <div className="form-group">
                                <label>Representative Image</label>
                                <div className="file-input-wrapper">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setImageFile(e.target.files[0])}
                                    />
                                </div>
                                {(imageFile || currentService.image_url) && (
                                    <div className="image-preview">
                                        <img
                                            src={imageFile ? URL.createObjectURL(imageFile) : currentService.image_url}
                                            alt="Preview"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                                <button type="submit" className="save-btn" disabled={uploading}>
                                    <Save size={18} /> {uploading ? 'Processing...' : 'Save Item'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PackageServiceManager;

import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, Layers, ArrowRight } from 'lucide-react';
import CategoryManager from './CategoryManager';
import './ServicesManager.css';

const ServicesManager = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentService, setCurrentService] = useState({ title: '', description: '', image_url: '', order_index: 0, external_link: '' });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .order('order_index', { ascending: true });

        if (error) {
            console.error('Error fetching services:', error);
            // alert('Error fetching services: ' + error.message);
        } else {
            setServices(data || []);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;

        const { error } = await supabase
            .from('services')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Error deleting service: ' + error.message);
        } else {
            setServices(services.filter(service => service.id !== id));
        }
    };

    const handleImageUpload = async (file) => {
        if (!file) return null;

        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('service-images')
            .upload(filePath, file);

        if (uploadError) {
            console.error('Upload Error:', uploadError);
            throw uploadError;
        }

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
                // Update
                const { error } = await supabase
                    .from('services')
                    .update({
                        title: currentService.title,
                        description: currentService.description,
                        image_url: imageUrl,
                        order_index: parseInt(currentService.order_index) || 0,
                        external_link: currentService.external_link
                    })
                    .eq('id', currentService.id);

                if (error) throw error;
            } else {
                // Create
                const { error } = await supabase
                    .from('services')
                    .insert([{
                        title: currentService.title,
                        description: currentService.description,
                        image_url: imageUrl,
                        order_index: parseInt(currentService.order_index) || 0,
                        external_link: currentService.external_link
                    }]);

                if (error) throw error;
            }

            fetchServices();
            setIsEditing(false);
            setCurrentService({ title: '', description: '', image_url: '', order_index: 0, external_link: '' });
            setImageFile(null);
        } catch (error) {
            alert('Error saving service: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const openEditModal = (service) => {
        setCurrentService(service || { title: '', description: '', image_url: '', order_index: 0, external_link: '' });
        setImageFile(null);
        setIsEditing(true);
    };

    if (selectedService) {
        return (
            <CategoryManager
                serviceId={selectedService.id}
                serviceName={selectedService.title}
                onBack={() => setSelectedService(null)}
            />
        );
    }

    return (
        <div className="services-manager">
            <div className="manager-header">
                <h2>Services Management</h2>
                <button className="add-btn" onClick={() => openEditModal(null)}>
                    <Plus size={20} /> Add New Service
                </button>
            </div>

            {loading ? (
                <p>Loading services...</p>
            ) : (
                <div className="services-list">
                    {services.length === 0 ? (
                        <p className="no-data">No services found. Add one to get started!</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Order</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Manage Categories</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map(service => (
                                    <tr key={service.id}>
                                        <td>
                                            <img src={service.image_url} alt={service.title} className="table-thumb" />
                                        </td>
                                        <td>{service.order_index}</td>
                                        <td>{service.title}</td>
                                        <td>{service.description}</td>
                                        <td>
                                            <button className="icon-btn" onClick={() => setSelectedService(service)} title="Manage Categories" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <Layers size={16} /> Manage Content
                                                <ArrowRight size={14} />
                                            </button>
                                        </td>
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
                            <h3>{currentService.id ? 'Edit Service' : 'Add New Service'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Service Title</label>
                                <input
                                    type="text"
                                    value={currentService.title}
                                    onChange={e => setCurrentService({ ...currentService, title: e.target.value })}
                                    required
                                    maxLength={50}
                                    placeholder="Max 50 characters"
                                />
                                <div className="helper-text">{currentService.title.length}/50 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={currentService.description}
                                    onChange={e => setCurrentService({ ...currentService, description: e.target.value })}
                                    required
                                    maxLength={200}
                                    placeholder="Max 200 characters"
                                />
                                <div className="helper-text">{currentService.description.length}/200 characters</div>
                            </div>
                            <div className="form-group">
                                <label>Order Index</label>
                                <input
                                    type="number"
                                    value={currentService.order_index}
                                    onChange={e => setCurrentService({ ...currentService, order_index: e.target.value })}
                                    required
                                    placeholder="Lower numbers appear first (e.g., -10)"
                                />
                                <div className="helper-text">Sequence: Celebration Packages (-10), Plan With AI (-5)</div>
                            </div>
                            <div className="form-group">
                                <label>Custom Link (Optional)</label>
                                <input
                                    type="text"
                                    value={currentService.external_link || ''}
                                    onChange={e => setCurrentService({ ...currentService, external_link: e.target.value })}
                                    placeholder="e.g. /celebration-packages (Leave blank for standard services)"
                                />
                            </div>
                            <div className="form-group">
                                <label>Service Image</label>
                                <div className="file-input-wrapper">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setImageFile(e.target.files[0])}
                                    />
                                    <div className="file-requirements">
                                        Max size: 2MB | Aspect Ratio: 4:3 or 16:9 recommended
                                    </div>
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
                                    <Save size={18} /> {uploading ? 'Serving...' : 'Save Service'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ServicesManager;

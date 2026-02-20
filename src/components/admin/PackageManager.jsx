import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { Trash2, Edit, Plus, X, Save, List, ArrowRight } from 'lucide-react';
import PackageServiceManager from './PackageServiceManager';
import './ServicesManager.css';

const PackageManager = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPackage, setCurrentPackage] = useState({ name: '', description: '', price: '' });
    const [selectedPackage, setSelectedPackage] = useState(null);

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('packages')
            .select('*')
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching packages:', error);
        } else {
            setPackages(data || []);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this package?')) return;

        const { error } = await supabase
            .from('packages')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Error deleting package: ' + error.message);
        } else {
            setPackages(packages.filter(pkg => pkg.id !== id));
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (currentPackage.id) {
                const { error } = await supabase
                    .from('packages')
                    .update({
                        name: currentPackage.name,
                        description: currentPackage.description,
                        price: currentPackage.price
                    })
                    .eq('id', currentPackage.id);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('packages')
                    .insert([currentPackage]);
                if (error) throw error;
            }

            fetchPackages();
            setIsEditing(false);
            setCurrentPackage({ name: '', description: '', price: '' });
        } catch (error) {
            alert('Error saving package: ' + error.message);
        }
    };

    const openEditModal = (pkg) => {
        setCurrentPackage(pkg || { name: '', description: '', price: '' });
        setIsEditing(true);
    };

    if (selectedPackage) {
        return (
            <PackageServiceManager
                packageId={selectedPackage.id}
                packageName={selectedPackage.name}
                onBack={() => setSelectedPackage(null)}
            />
        );
    }

    return (
        <div className="services-manager">
            <div className="manager-header">
                <h2>Celebration Packages</h2>
                <button className="add-btn" onClick={() => openEditModal(null)}>
                    <Plus size={20} /> Add New Package
                </button>
            </div>

            {loading ? (
                <p>Loading packages...</p>
            ) : (
                <div className="services-list">
                    {packages.length === 0 ? (
                        <p className="no-data">No packages found. Link services to create a package!</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th>Price</th>
                                    <th>Manage Items</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {packages.map(pkg => (
                                    <tr key={pkg.id}>
                                        <td>{pkg.name}</td>
                                        <td>{pkg.description}</td>
                                        <td>{pkg.price}</td>
                                        <td>
                                            <button className="icon-btn" onClick={() => setSelectedPackage(pkg)} title="Manage Included Services" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <List size={16} /> Manage Items
                                                <ArrowRight size={14} />
                                            </button>
                                        </td>
                                        <td className="actions-cell">
                                            <button className="icon-btn edit" onClick={() => openEditModal(pkg)}>
                                                <Edit size={18} />
                                            </button>
                                            <button className="icon-btn delete" onClick={() => handleDelete(pkg.id)}>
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
                            <h3>{currentPackage.id ? 'Edit Package' : 'Add New Package'}</h3>
                            <button className="close-btn" onClick={() => setIsEditing(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Package Name</label>
                                <input
                                    type="text"
                                    value={currentPackage.name}
                                    onChange={e => setCurrentPackage({ ...currentPackage, name: e.target.value })}
                                    required
                                    placeholder="e.g. Premium Wedding Package"
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={currentPackage.description}
                                    onChange={e => setCurrentPackage({ ...currentPackage, description: e.target.value })}
                                    required
                                    placeholder="What's included in this package?"
                                />
                            </div>
                            <div className="form-group">
                                <label>Price (₹)</label>
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <span style={{ position: 'absolute', left: '12px', color: '#7f8c8d', fontWeight: 'bold' }}>₹</span>
                                    <input
                                        type="text"
                                        style={{ paddingLeft: '28px' }}
                                        value={currentPackage.price}
                                        onChange={e => setCurrentPackage({ ...currentPackage, price: e.target.value })}
                                        required
                                        placeholder="e.g. 2,50,000"
                                    />
                                </div>
                                <div className="helper-text">Enter the amount only. The ₹ symbol will be added automatically on the site.</div>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                                <button type="submit" className="save-btn">
                                    <Save size={18} /> Save Package
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PackageManager;

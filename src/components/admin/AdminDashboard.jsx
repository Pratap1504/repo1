import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import { LayoutDashboard, Users, FileText, Settings, LogOut, Menu, X } from 'lucide-react';
import ServicesManager from './ServicesManager';
import PackageManager from './PackageManager';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin');
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="dashboard-welcome">
                        <h2>Welcome, Admin!</h2>
                        <p>Manage your events, services, and users from here.</p>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h3>Total Services</h3>
                                <p className="stat-value">12</p>
                            </div>
                            <div className="stat-card">
                                <h3>Active Packages</h3>
                                <p className="stat-value">8</p>
                            </div>
                            <div className="stat-card">
                                <h3>Pending Enquiries</h3>
                                <p className="stat-value">5</p>
                            </div>
                        </div>
                    </div>
                );
            case 'services':
                return <ServicesManager />;
            case 'packages':
                return <PackageManager />;
            default:
                return <div>Select a menu item</div>;
        }
    };

    return (
        <div className="admin-dashboard">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h3>EventShoppe Admin</h3>
                    <button className="close-sidebar-btn" onClick={toggleSidebar}>
                        <X size={24} />
                    </button>
                </div>
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('services'); setIsSidebarOpen(false); }}
                    >
                        <FileText size={20} /> Services
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'packages' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('packages'); setIsSidebarOpen(false); }}
                    >
                        <Users size={20} /> Packages
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }}
                    >
                        <Settings size={20} /> Settings
                    </button>
                </nav>
                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-content">
                <header className="dashboard-header">
                    <button className="menu-btn" onClick={toggleSidebar}>
                        <Menu size={24} />
                    </button>
                    <div className="header-title">Dashboard</div>
                    <div className="user-profile">Admin</div>
                </header>
                <div className="content-area">
                    {renderContent()}
                </div>
            </main>

            {/* Overlay for mobile sidebar */}
            {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
        </div>
    );
};

export default AdminDashboard;

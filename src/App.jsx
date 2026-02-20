import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import ServiceCategoriesPage from './components/pages/ServiceCategoriesPage';
import ServiceListingPage from './components/pages/ServiceListingPage';
import CelebrationPackagesPage from './components/pages/CelebrationPackagesPage';
import AIPlannerPage from './components/pages/AIPlannerPage';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import ProtectedRoute from './components/admin/ProtectedRoute';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service-categories" element={<ServiceCategoriesPage />} />
          <Route path="/service-listing/:subCategoryId" element={<ServiceListingPage />} />
          <Route path="/celebration-packages" element={<CelebrationPackagesPage />} />
          <Route path="/plan-with-ai" element={<AIPlannerPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Layouts
import MainLayout from '../layouts/MainLayout';
import BuyerLayout from '../layouts/BuyerLayout';
import SupplierLayout from '../layouts/SupplierLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import Home from '../pages/public/Home';
import Products from '../pages/public/Products';
import ProductDetails from '../pages/public/ProductDetails';
import Suppliers from '../pages/public/Suppliers';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';

// Buyer Pages
import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import BuyerRFQs from '../pages/buyer/BuyerRFQs';
import BuyerRFQDetails from '../pages/buyer/BuyerRFQDetails';
import BuyerQuotations from '../pages/buyer/BuyerQuotations';
import BuyerOrders from '../pages/buyer/BuyerOrders';
import BuyerNotifications from '../pages/buyer/BuyerNotifications';
import BuyerProfile from '../pages/buyer/BuyerProfile';

// Supplier Pages
import SupplierDashboard from '../pages/supplier/SupplierDashboard';
import SupplierProducts from '../pages/supplier/SupplierProducts';
import SupplierAddProduct from '../pages/supplier/SupplierAddProduct';
import SupplierRFQs from '../pages/supplier/SupplierRFQs';
import SupplierQuotations from '../pages/supplier/SupplierQuotations';
import SupplierOrders from '../pages/supplier/SupplierOrders';
import SupplierInventory from '../pages/supplier/SupplierInventory';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminSuppliers from '../pages/admin/AdminSuppliers';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminReports from '../pages/admin/AdminReports';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Public Marketplace Routes ── */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ── Protected Buyer Routes ── */}
      <Route
        path="/buyer"
        element={
          <ProtectedRoute allowedRoles={['BUYER']}>
            <BuyerLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<BuyerDashboard />} />
        <Route path="rfqs" element={<BuyerRFQs />} />
        <Route path="rfqs/:id" element={<BuyerRFQDetails />} />
        <Route path="quotations" element={<BuyerQuotations />} />
        <Route path="orders" element={<BuyerOrders />} />
        <Route path="notifications" element={<BuyerNotifications />} />
        <Route path="profile" element={<BuyerProfile />} />
        {/* Redirect /buyer to /buyer/dashboard */}
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ── Protected Supplier Routes ── */}
      <Route
        path="/supplier"
        element={
          <ProtectedRoute allowedRoles={['SUPPLIER']}>
            <SupplierLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<SupplierDashboard />} />
        <Route path="products" element={<SupplierProducts />} />
        <Route path="add-product" element={<SupplierAddProduct />} />
        <Route path="rfqs" element={<SupplierRFQs />} />
        <Route path="quotations" element={<SupplierQuotations />} />
        <Route path="orders" element={<SupplierOrders />} />
        <Route path="inventory" element={<SupplierInventory />} />
        {/* Redirect /supplier to /supplier/dashboard */}
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ── Protected Admin Routes ── */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="suppliers" element={<AdminSuppliers />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="reports" element={<AdminReports />} />
        {/* Redirect /admin to /admin/dashboard */}
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ── Global Redirect fallback ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import pages
import Home from '../../pages/public/Home';
import Login from '../../pages/public/Login';
import NotFound from '../../pages/public/NotFound';
import BookingPage from '../../pages/public/BookingPage';
// import Dashboard from '../../pages/admin/Dashboard';
// import Users from '../../pages/admin/Users';
// import Reports from '../../pages/admin/Reports';
// import Settings from '../../pages/admin/Settings';
import ManageBooking from '../../pages/Admin/ManageBooking';
import ManageStadium from '../../pages/Admin/ManageStadium';
// import Home from '../../pages/Admin/Home';
import Dashboard from '../../pages/Admin/Dashboard';


const CustomRouter = () => {
  return (
    <Routes>
      {/* Public routes (no header/sidebar) */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/booking" element={<BookingPage />} />
      
      {/* Admin routes (with header/sidebar) */}
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/manage-booking" element={<ManageBooking />} />
      <Route path="/admin/manage-stadium" element={<ManageStadium />} />
      {/* <Route path="/admin/settings" element={<Settings />} /> */}
      
      {/* Redirect /admin/* to /admin if no match */}
      <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
      
      {/* 404 page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default CustomRouter;
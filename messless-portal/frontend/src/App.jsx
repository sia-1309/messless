import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import Landing from './pages/Landing';

// Core Pages (Phase 1)
import Dashboard from './pages/Dashboard';
import Menu from './pages/Menu';
import Attendance from './pages/Attendance';

// Phase 2 Pages
import Profile from './pages/Profile';
import Rate from './pages/Rate';
import Ratings from './pages/Ratings';
import Bill from './pages/Bill';
import Payment from './pages/Payment';
import Complaints from './pages/Complaints';
import Settings from './pages/Settings';

// Phase 4 (Admin) Pages
import AdminLayout from './components/Layout/AdminLayout';
import Forecasting from './pages/admin/Forecasting';
import FeedbackAnalytics from './pages/admin/FeedbackAnalytics';
import PortionControl from './pages/admin/PortionControl';
import WasteTracking from './pages/admin/WasteTracking';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        {/* Student Routes */}
        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="menu" element={<Menu />} />
          <Route path="attendance" element={<Attendance />} />
          
          {/* Phase 2 Routes */}
          <Route path="profile" element={<Profile />} />
          <Route path="rate" element={<Rate />} />
          <Route path="ratings" element={<Ratings />} />
          <Route path="bill" element={<Bill />} />
          <Route path="payment" element={<Payment />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/forecasting" replace />} />
          <Route path="forecasting" element={<Forecasting />} />
          <Route path="feedback" element={<FeedbackAnalytics />} />
          <Route path="portions" element={<PortionControl />} />
          <Route path="waste" element={<WasteTracking />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

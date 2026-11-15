// Standalone preview only. This file is not your existing app's src/main.jsx.
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import DashboardRoutes from './DashboardRoutes';
import LoginPage from './page/LoginPage';

function LoginRoute() {
  const navigate = useNavigate();
  const goToDashboard = () => navigate('/dashboard', { replace: true });

  return <LoginPage onLogin={goToDashboard} onDemo={goToDashboard} />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/dashboard/*" element={<DashboardRoutes loginPath="/login" />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
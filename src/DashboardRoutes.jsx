import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import { DashboardProvider } from './services/DashboardContext';
import DashboardOverviewPage from './page/DashboardOverviewPage';
import MarketExplorerPage from './page/MarketExplorerPage';
import ProductAnalysisPage from './page/ProductAnalysisPage';
import RankedMarketPage from './page/RankedMarketPage';
import CountryComparisonPage from './page/CountryComparisonPage';
import CountryProfilePage from './page/CountryProfilePage';
import RiskAndBarrierPage from './page/RiskAndBarrierPage';
import ReportPage from './page/ReportPage';
import SavedAnalysesPage from './page/SavedAnalysesPage';
import SettingsPage from './page/SettingsPage';
import UserProfilePage from './page/UserProfilePage';
import HelpGuidancePage from './page/HelpGuidancePage';

export default function DashboardRoutes({ overviewElement, onSignOut, onChangePassword, loginPath = '/login' }) {
  return <DashboardProvider>
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={overviewElement ?? <DashboardOverviewPage />} />
        <Route path="markets" element={<MarketExplorerPage />} />
        <Route path="products" element={<ProductAnalysisPage />} />
        <Route path="rankings" element={<RankedMarketPage />} />
        <Route path="compare" element={<CountryComparisonPage />} />
        <Route path="country/:countryId" element={<CountryProfilePage />} />
        <Route path="risk" element={<RiskAndBarrierPage />} />
        <Route path="reports" element={<ReportPage />} />
        <Route path="saved" element={<SavedAnalysesPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="profile" element={<UserProfilePage onSignOut={onSignOut} onChangePassword={onChangePassword} loginPath={loginPath} />} />
        <Route path="help" element={<HelpGuidancePage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  </DashboardProvider>;
}


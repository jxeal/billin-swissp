import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const SignUpPage = lazy(() => import('./pages/SignUpPage').then(m => ({ default: m.SignUpPage })));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const NewPasswordPage = lazy(() => import('./pages/NewPasswordPage').then(m => ({ default: m.NewPasswordPage })));
const SetupBasicDetail = lazy(() => import('./pages/SetupBasicDetail').then(m => ({ default: m.SetupBasicDetail })));
const SetupBusinessProfile = lazy(() => import('./pages/SetupBusinessProfile').then(m => ({ default: m.SetupBusinessProfile })));
const SetupTradingSetup = lazy(() => import('./pages/SetupTradingSetup').then(m => ({ default: m.SetupTradingSetup })));
const DashboardOverview = lazy(() => import('./pages/DashboardOverview').then(m => ({ default: m.DashboardOverview })));
const InventoryPage = lazy(() => import('./pages/InventoryPage').then(m => ({ default: m.InventoryPage })));
const BillHistoryPage = lazy(() => import('./pages/BillHistoryPage').then(m => ({ default: m.BillHistoryPage })));
const SalesPurchasePage = lazy(() => import('./pages/SalesPurchasePage').then(m => ({ default: m.SalesPurchasePage })));
const PartiesPage = lazy(() => import('./pages/PartiesPage').then(m => ({ default: m.PartiesPage })));
const ManagementPage = lazy(() => import('./pages/ManagementPage').then(m => ({ default: m.ManagementPage })));
const POSPage = lazy(() => import('./pages/POSPage').then(m => ({ default: m.POSPage })));
const POSTerminal = lazy(() => import('./pages/POSTerminal').then(m => ({ default: m.POSTerminal })));
const POSQuickSell = lazy(() => import('./pages/POSQuickSell').then(m => ({ default: m.POSQuickSell })));
const ExpensesPage = lazy(() => import('./pages/ExpensesPage').then(m => ({ default: m.ExpensesPage })));
const BankPage = lazy(() => import('./pages/BankPage').then(m => ({ default: m.BankPage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-brand">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/new-password" element={<NewPasswordPage />} />
          <Route path="/setup/basic" element={<SetupBasicDetail />} />
          <Route path="/setup/business" element={<SetupBusinessProfile />} />
          <Route path="/setup/trading" element={<SetupTradingSetup />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/history" element={<BillHistoryPage />} />
          <Route path="/sales" element={<SalesPurchasePage />} />
          <Route path="/parties" element={<PartiesPage />} />
          <Route path="/management" element={<ManagementPage />} />
          <Route path="/pos" element={<POSPage />} />
          <Route path="/pos/terminal" element={<POSTerminal />} />
          <Route path="/pos/quicksell" element={<POSQuickSell />} />
          <Route path="/expenses" element={<ExpensesPage />} />
          <Route path="/bank" element={<BankPage />} />
          <Route path="/reports" element={<ReportsPage />} />

          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

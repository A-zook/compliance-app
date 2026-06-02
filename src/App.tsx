import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LoginPage } from './features/auth/LoginPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { AlertsPage } from './features/alerts/AlertsPage';
import { CasesPage } from './features/cases/CasesPage';
import { CaseDetailPage } from './features/cases/CaseDetailPage';
import { MerchantsPage } from './features/merchants/MerchantsPage';
import { MerchantDetailPage } from './features/merchants/MerchantDetailPage';
import { DocumentsPage } from './features/documents/DocumentsPage';
import { RiskScreeningPage } from './features/risk/RiskScreeningPage';
import { TeamPage } from './features/team/TeamPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { ProtectedRoute } from './routes/ProtectedRoute';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/app" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/app/alerts" element={<ProtectedRoute><AlertsPage /></ProtectedRoute>} />
          <Route path="/app/cases" element={<ProtectedRoute><CasesPage /></ProtectedRoute>} />
          <Route path="/app/cases/:caseId" element={<ProtectedRoute><CaseDetailPage /></ProtectedRoute>} />
          <Route path="/app/merchants" element={<ProtectedRoute><MerchantsPage /></ProtectedRoute>} />
          <Route path="/app/merchants/:merchantId" element={<ProtectedRoute><MerchantDetailPage /></ProtectedRoute>} />
          <Route path="/app/documents" element={<ProtectedRoute><DocumentsPage /></ProtectedRoute>} />
          <Route path="/app/risk-screening" element={<ProtectedRoute><RiskScreeningPage /></ProtectedRoute>} />
          <Route path="/app/team" element={<ProtectedRoute><TeamPage /></ProtectedRoute>} />
          <Route path="/app/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

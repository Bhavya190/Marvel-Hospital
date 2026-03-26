import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import LoginPage from './pages/auth/LoginPage';
import Dashboard from './pages/dashboard/Dashboard';
import PatientList from './pages/patients/PatientList';
import AnalyticsDashboard from './pages/reports/AnalyticsDashboard';
import AppointmentCalendar from './pages/appointments/AppointmentCalendar';
import IPDManagement from './pages/ipd/IPDManagement';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
};

import ANCWorkflow from './pages/gynae/ANCWorkflow';
import PNCWorkflow from './pages/gynae/PNCWorkflow';
import BillingManagement from './pages/billing/BillingManagement';
import LabManagement from './pages/lab/LabManagement';
import PharmacyManagement from './pages/pharmacy/PharmacyManagement';
import AdminPanel from './pages/admin/AdminPanel';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="patients" element={<PatientList />} />
              <Route path="appointments" element={<AppointmentCalendar />} />
              <Route path="ipd" element={<IPDManagement />} />
              <Route path="lab" element={<LabManagement />} />
              <Route path="pharmacy" element={<PharmacyManagement />} />
              <Route path="billing" element={<BillingManagement />} />
              <Route path="admin" element={<AdminPanel />} />
              <Route path="anc/:patientId" element={<ANCWorkflow />} />
              <Route path="pnc/:patientId" element={<PNCWorkflow />} />
              <Route path="reports" element={<AnalyticsDashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

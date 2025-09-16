import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import DoctorDashboard from './components/dashboard/DoctorDashboard';
import PatientDashboard from './components/dashboard/PatientDashboard';
import AppointmentCalendar from './components/calendar/AppointmentCalendar';
import VideoCall from './components/video/VideoCall';
import PatientRecords from './components/patient/PatientRecords';
import BillingPortal from './components/billing/BillingPortal';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import LoginForm from './components/auth/LoginForm';

const MainApp: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return user.role === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />;
      case 'appointments':
        return <AppointmentCalendar />;
      case 'video-calls':
        return <VideoCall />;
      case 'patients':
        return user.role === 'doctor' ? <PatientRecords /> : null;
      case 'medical-records':
        return <PatientRecords />;
      case 'prescriptions':
        return <BillingPortal />;
      case 'billing':
        return <BillingPortal />;
      case 'analytics':
        return user.role === 'doctor' ? <AnalyticsDashboard /> : null;
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Settings panel will be implemented here.
            </p>
          </div>
        );
      default:
        return user.role === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 min-h-screen">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <MainApp />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import MedicalImageAnalysis from './pages/MedicalImageAnalysis';
import PatientManagement from './pages/PatientManagement';
import DiagnosticPortal from './pages/DiagnosticPortal';
import TelemedicinePortal from './pages/TelemedicinePortal';
import PredictiveAnalytics from './pages/PredictiveAnalytics';
import PatientDetail from './pages/PatientDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/medical-imaging" element={<MedicalImageAnalysis />} />
            <Route path="/patients" element={<PatientManagement />} />
            <Route path="/patients/:id" element={<PatientDetail />} />
            <Route path="/diagnostics" element={<DiagnosticPortal />} />
            <Route path="/telemedicine" element={<TelemedicinePortal />} />
            <Route path="/analytics" element={<PredictiveAnalytics />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;

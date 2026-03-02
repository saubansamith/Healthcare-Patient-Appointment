// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Patients from "./Pages/Patient";
import PatientDetails from "./Pages/PatientDetails";
import PerformanceTest from "./Pages/PerformanceTest";
import Navbar from "./Components/Navbar";
import { PatientProvider, PatientContext } from "./Context/PatientContext";
import "./style.css";

// Wrapper that redirects to /login if user is not authenticated
function ProtectedRoute({ children }) {
  const { patient } = useContext(PatientContext);
  if (!patient) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Inner layout that conditionally shows Navbar only when logged in
function AppLayout() {
  const { patient } = useContext(PatientContext);
  return (
    <>
      {patient && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
        <Route path="/patient-details/:id" element={<ProtectedRoute><PatientDetails /></ProtectedRoute>} />
        <Route path="/performance-test" element={<ProtectedRoute><PerformanceTest /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <PatientProvider>
      <Router>
        <AppLayout />
      </Router>
    </PatientProvider>
  );
}

export default App;
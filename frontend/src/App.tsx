import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ResumeUpload from './pages/ResumeUpload';
import Assessment from './pages/Assessment';
import JobMatches from './pages/JobMatches';
import SkillGap from './pages/SkillGap';
import Roadmap from './pages/Roadmap';
import Profile from './pages/Profile';

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function ProtectedPage({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<AppLayout><Landing /></AppLayout>} />
          <Route path="/auth" element={<Auth />} />

          {/* Protected */}
          <Route path="/dashboard" element={<ProtectedPage><Dashboard /></ProtectedPage>} />
          <Route path="/resume" element={<ProtectedPage><ResumeUpload /></ProtectedPage>} />
          <Route path="/assessment" element={<ProtectedPage><Assessment /></ProtectedPage>} />
          <Route path="/jobs" element={<ProtectedPage><JobMatches /></ProtectedPage>} />
          <Route path="/gap" element={<ProtectedPage><SkillGap /></ProtectedPage>} />
          <Route path="/roadmap" element={<ProtectedPage><Roadmap /></ProtectedPage>} />
          <Route path="/profile" element={<ProtectedPage><Profile /></ProtectedPage>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

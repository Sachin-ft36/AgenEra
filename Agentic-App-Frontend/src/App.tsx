import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LearningApp from './pages/LearningApp';
import AdminPanel from './pages/AdminPanel';
import NotesPage from './pages/NotesPage';
import RoadmapPage from './pages/RoadmapPage';
import PublicRoadmapPage from './pages/PublicRoadmapPage';
import DashboardPage from './pages/DashboardPage';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { useRoadmapStore } from './store/useRoadmapStore';
import LoginPage from './pages/LoginPage';
import SubscriptionPage from './pages/SubscriptionPage';
import './index.css';

// The layout for authenticated users (includes Header and Sidebar)
const AuthenticatedLayout = ({ children, isSidebarOpen, setIsSidebarOpen }: any) => {
  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column' }}>
      <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
        <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="main-area" style={{ flex: 1, position: 'relative', overflow: 'hidden', height: '100%' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { startDate, setStartDate } = useRoadmapStore();

  useEffect(() => {
    if (!startDate) {
      setStartDate(new Date().toISOString());
    }
  }, [startDate, setStartDate]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/pricing" element={<SubscriptionPage />} />
        <Route path="/public-roadmap" element={<PublicRoadmapPage />} />
        
        <Route path="/*" element={
          <AuthenticatedLayout isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/learning" element={<LearningApp />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </AuthenticatedLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

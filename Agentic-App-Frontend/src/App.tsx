import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LearningApp from './pages/LearningApp';
import AdminPanel from './pages/AdminPanel';
import NotesPage from './pages/NotesPage';
import RoadmapPage from './pages/RoadmapPage';
import DashboardPage from './pages/DashboardPage';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { useRoadmapStore } from './store/useRoadmapStore';
import './index.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { startDate, setStartDate } = useRoadmapStore();

  useEffect(() => {
    // If no start date exists, set it to right now (ISO string)
    if (!startDate) {
      setStartDate(new Date().toISOString());
    }
  }, [startDate, setStartDate]);

  return (
    <BrowserRouter>
      <div className="app-container" style={{ display: 'flex', flexDirection: 'column' }}>
        <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
          <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
          <div className="main-area" style={{ flex: 1, position: 'relative', overflow: 'hidden', height: '100%' }}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/learning" element={<LearningApp />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TopNav } from './components/TopNav';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import { Notifications } from './pages/Notifications';
import { History } from './pages/History';
import { Settings } from './pages/Settings';
import { useNotificationStore } from './store/useNotificationStore';

function App() {
  const { toasts, removeToast } = useNotificationStore();

  return (
    <Router>
      <div className="min-h-screen bg-neutral">
        <TopNav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </Router>
  );
}

export default App;

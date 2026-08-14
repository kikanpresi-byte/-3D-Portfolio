import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import AdminDashboard from './pages/AdminDashboard';
import { LayoutDashboard } from 'lucide-react';

export default function App() {
  return (
    <Router>
      <div className="relative w-full h-screen bg-[#020617] text-slate-200 overflow-hidden font-sans flex flex-col">
        
        {/* Simple global nav */}
        <nav className="absolute top-0 left-0 w-full h-14 border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-md flex justify-between items-center px-6 z-50">
          <div className="pointer-events-auto flex items-center gap-4">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <div className="w-4 h-4 border-2 border-white rotate-45"></div>
            </div>
            <Link to="/" className="text-lg font-bold tracking-tight hover:text-indigo-400 transition-colors">
              Portofolio<span className="text-indigo-400">3D</span>
            </Link>
          </div>
          <div className="pointer-events-auto">
            <Link to="/admin" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-all shadow-sm">
              <LayoutDashboard size={16} />
              <span>Admin Dasbor</span>
            </Link>
          </div>
        </nav>

        <main className="flex-1 w-full h-full pt-14">
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

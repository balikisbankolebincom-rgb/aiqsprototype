
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import TopNav from './components/Layout/TopNav';
import HomeDashboard from './components/Dashboard/Home';
import OverviewDashboard from './components/Dashboard/Overview';
import ProjectsOverview from './components/Dashboard/ProjectsOverview';
import CostReportDashboard from './components/Dashboard/CostReport';

// Define the Layout component with an optional children prop to resolve TS errors
const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 text-[#111827]">
      <Sidebar />
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopNav />
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified login for prototype: any valid email/password combination works
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111111]">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md animate-in zoom-in duration-300">
        <div className="text-center mb-8">
           <div className="bg-black text-white font-bold p-4 text-xl leading-tight inline-block mb-4">
              AI-QS<br /><span className="text-[12px] tracking-widest border-t border-white block pt-0.5">BTCM</span>
           </div>
           <h2 className="text-2xl font-bold text-gray-900">Portal Login</h2>
           <p className="text-gray-500 text-sm">Enter your credentials to access the project manager portal.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. patrick@ai-qs.io"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#22c55e] text-white py-3 rounded-lg font-bold shadow-lg shadow-green-100 hover:bg-green-600 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Sign In
          </button>
        </form>
        
        <div className="mt-8 text-center text-xs text-gray-400">
          <p>By logging in, you agree to our Terms of Service.</p>
          <a href="#" className="text-green-600 hover:underline">Forgot password?</a>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomeDashboard />} />
          <Route path="/overview" element={<OverviewDashboard />} />
          <Route path="/projects/overview" element={<ProjectsOverview />} />
          <Route path="/projects/cost-report" element={<CostReportDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

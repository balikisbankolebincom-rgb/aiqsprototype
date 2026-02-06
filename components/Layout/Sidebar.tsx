
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, Briefcase, ChevronDown, ChevronRight } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [projectsOpen, setProjectsOpen] = useState(true);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-64 bg-[#111111] text-white flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex items-center justify-between">
        <div className="bg-white text-black font-bold p-2 text-sm leading-tight text-center">
          AI-QS<br /><span className="text-[10px] tracking-widest border-t border-black block pt-0.5">BTCM</span>
        </div>
      </div>

      <nav className="flex-1 mt-4 px-3 space-y-1">
        <Link
          to="/"
          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            isActive('/') ? 'bg-[#1a1a1a] text-[#22c55e] border-l-4 border-[#22c55e]' : 'hover:bg-[#1a1a1a] text-gray-400'
          }`}
        >
          <Home size={20} />
          <span className="font-medium">Home</span>
        </Link>

        <Link
          to="/overview"
          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            isActive('/overview') ? 'bg-[#1a1a1a] text-[#22c55e] border-l-4 border-[#22c55e]' : 'hover:bg-[#1a1a1a] text-gray-400'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Overview</span>
        </Link>

        <div className="space-y-1">
          <button
            onClick={() => setProjectsOpen(!projectsOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
              location.pathname.startsWith('/projects') ? 'text-[#22c55e]' : 'text-gray-400 hover:bg-[#1a1a1a]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Briefcase size={20} />
              <span className="font-medium">Projects</span>
            </div>
            {projectsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {projectsOpen && (
            <div className="pl-12 space-y-1">
              <Link
                to="/projects/overview"
                className={`block py-2 text-sm font-medium transition-colors ${
                  isActive('/projects/overview') ? 'text-white' : 'text-gray-500 hover:text-white'
                }`}
              >
                - Overview
              </Link>
              <Link
                to="/projects/cost-report"
                className={`block py-2 text-sm font-medium transition-colors ${
                  isActive('/projects/cost-report') ? 'text-white' : 'text-gray-500 hover:text-white'
                }`}
              >
                - Cost Report Dashboard
              </Link>
            </div>
          )}
        </div>
      </nav>

      <div className="p-6 text-gray-600 text-[10px] border-t border-gray-900 mt-auto">
        &copy; 2024 AI-QS BTCM. All rights reserved.
      </div>
    </div>
  );
};

export default Sidebar;

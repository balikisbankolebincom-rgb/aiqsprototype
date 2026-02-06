
import React from 'react';
import { Search, Bell, Mail, ChevronDown, Menu } from 'lucide-react';

const TopNav = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center space-x-4">
        <button className="text-gray-500 lg:hidden">
          <Menu size={24} />
        </button>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-4 text-gray-400">
          <button className="hover:text-gray-600"><Search size={20} /></button>
          <button className="hover:text-gray-600"><Bell size={20} /></button>
          <button className="hover:text-gray-600 relative">
            <Mail size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-3 h-3 flex items-center justify-center rounded-full">3</span>
          </button>
        </div>

        <div className="h-8 w-[1px] bg-gray-200"></div>

        <button className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900 leading-none">Patrick</p>
          </div>
          <img
            src="https://picsum.photos/seed/patrick/40/40"
            alt="User profile"
            className="w-10 h-10 rounded-full border border-gray-100"
          />
          <ChevronDown size={16} className="text-gray-400" />
        </button>
      </div>
    </header>
  );
};

export default TopNav;

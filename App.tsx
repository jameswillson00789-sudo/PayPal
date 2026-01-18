
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SendMoney from './components/SendMoney';
import Login from './components/Login';
import { Bell, Search, Menu } from 'lucide-react';
import { MOCK_USER } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'send':
        return <SendMoney />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
              <Search size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Section Under Development</h2>
            <p className="text-gray-500 max-w-md">We're working hard to bring you the best {activeTab} experience. Please check back soon!</p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              Back to Dashboard
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex text-gray-900 animate-in fade-in duration-500">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); setMobileMenuOpen(false); }} 
        onLogout={handleLogout}
      />
      
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            className="w-64 h-full bg-white animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={(tab) => { setActiveTab(tab); setMobileMenuOpen(false); }} 
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}

      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* Top Navbar */}
        <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-600"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-xl w-64 lg:w-96 text-gray-400">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search transactions, help..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full text-gray-700"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{MOCK_USER.name}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Premium Account</p>
              </div>
              <img 
                src={MOCK_USER.avatar} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-100"
              />
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <div className="flex-1 p-6 lg:p-10 max-w-[1600px] mx-auto w-full">
          {renderContent()}
        </div>

        {/* Floating Mobile Action Button (Only on Dashboard) */}
        {activeTab === 'dashboard' && (
          <button 
            onClick={() => setActiveTab('send')}
            className="lg:hidden fixed bottom-8 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform active:scale-90 z-40"
          >
            <Menu size={24} />
          </button>
        )}
      </main>
    </div>
  );
};

export default App;

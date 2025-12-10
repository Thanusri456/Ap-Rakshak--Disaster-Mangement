import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import SOS from './pages/SOS';
import Analysis from './pages/Analysis';
import Resources from './pages/Resources';
import EarlyWarning from './pages/EarlyWarning';
import { Menu } from 'lucide-react';

// Simple placeholder components for sections not fully fleshed out in the prompt
const NewsPlaceholder = () => (
    <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Official News & Verification</h2>
        <p className="text-slate-500">
            Real-time feed from Government of AP + AI Misinformation filter coming here.
        </p>
    </div>
);

const GuidePlaceholder = () => (
    <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Community Safety Guides</h2>
        <p className="text-slate-500">
            Evacuation routes for Vizag, Guntur, and Vijayawada loaded here.
        </p>
    </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'early-warning': return <EarlyWarning />;
      case 'sos': return <SOS />;
      case 'analysis': return <Analysis />;
      case 'resources': return <Resources />;
      case 'news': return <NewsPlaceholder />;
      case 'awareness': return <GuidePlaceholder />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-white border-b border-slate-200 flex items-center px-4 justify-between">
           <div className="font-bold text-lg text-slate-800">AP RAKSHAK</div>
           <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-600">
             <Menu />
           </button>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;

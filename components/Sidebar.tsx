import React from 'react';
import { LayoutDashboard, AlertTriangle, Radio, Activity, Package, FileText, Info } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Live Dashboard', icon: LayoutDashboard },
    { id: 'early-warning', label: 'Early Warning', icon: Activity },
    { id: 'sos', label: 'SOS & Tracking', icon: Radio },
    { id: 'analysis', label: 'AI Damage Analysis', icon: AlertTriangle },
    { id: 'resources', label: 'Resource Mgmt', icon: Package },
    { id: 'news', label: 'News & Verify', icon: FileText },
    { id: 'awareness', label: 'Safety & Guides', icon: Info },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-0`}>
        <div className="flex items-center justify-center h-16 border-b border-slate-700 bg-slate-800">
          <div className="flex items-center space-x-2">
             <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center font-bold">AP</div>
             <span className="text-xl font-bold tracking-wider">RAKSHAK</span>
          </div>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-700 bg-slate-800">
           <div className="text-xs text-slate-400 text-center">
             Andhra Pradesh State <br/> Disaster Management Authority
           </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

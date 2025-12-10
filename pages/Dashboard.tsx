import React, { useState, useEffect } from 'react';
import APMap from '../components/APMap';
import { AP_DISTRICTS, INITIAL_RESOURCES } from '../services/data';
import { SOSAlert, District, AlertLevel } from '../types';
import { AlertCircle, Wind, CloudRain, Users } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [activeDistrict, setActiveDistrict] = useState<District | null>(null);
  
  // Mock SOS Alerts
  const [sosAlerts] = useState<SOSAlert[]>([
    { id: '1', timestamp: Date.now(), coords: { lat: 16.9, lng: 82.2 }, userId: 'u1', status: 'PENDING' },
    { id: '2', timestamp: Date.now(), coords: { lat: 18.3, lng: 83.9 }, userId: 'u2', status: 'PENDING' }
  ]);

  const criticalDistricts = AP_DISTRICTS.filter(d => d.alertLevel === AlertLevel.CRITICAL).length;
  const warningDistricts = AP_DISTRICTS.filter(d => d.alertLevel === AlertLevel.WARNING).length;

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-red-100 rounded-full text-red-600"><AlertCircle /></div>
          <div>
            <p className="text-sm text-slate-500">Critical Alerts</p>
            <p className="text-2xl font-bold text-slate-800">{criticalDistricts}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-orange-100 rounded-full text-orange-600"><Wind /></div>
          <div>
            <p className="text-sm text-slate-500">Cyclone Watch</p>
            <p className="text-2xl font-bold text-slate-800">{warningDistricts}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600"><CloudRain /></div>
          <div>
            <p className="text-sm text-slate-500">Heavy Rain</p>
            <p className="text-2xl font-bold text-slate-800">3 Dists</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600"><Users /></div>
          <div>
            <p className="text-sm text-slate-500">Teams Deployed</p>
            <p className="text-2xl font-bold text-slate-800">14</p>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Map Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-1 flex flex-col">
          <div className="p-3 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-semibold text-slate-800">Live Situation Map (Andhra Pradesh)</h2>
            <div className="flex space-x-2 text-xs">
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-1"></span> Critical</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-orange-400 mr-1"></span> Warning</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span> Normal</span>
            </div>
          </div>
          <div className="flex-1 relative">
            <APMap 
              districts={AP_DISTRICTS} 
              sosAlerts={sosAlerts} 
              onDistrictSelect={setActiveDistrict} 
            />
          </div>
        </div>

        {/* Info Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">
              {activeDistrict ? activeDistrict.name : "Select a District"}
            </h3>
            {activeDistrict && (
               <span className={`text-xs px-2 py-1 rounded-full font-bold ${activeDistrict.alertLevel === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                 {activeDistrict.alertLevel.toUpperCase()}
               </span>
            )}
          </div>
          
          <div className="p-4 flex-1 overflow-y-auto space-y-4">
             {activeDistrict ? (
               <>
                 <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500">Temperature</p>
                      <p className="font-semibold">{activeDistrict.weather.temp}°C</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500">Rainfall</p>
                      <p className="font-semibold">{activeDistrict.weather.rainfall} mm</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500">Wind</p>
                      <p className="font-semibold">{activeDistrict.weather.windSpeed} km/h</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500">Population</p>
                      <p className="font-semibold">{(activeDistrict.population / 1000000).toFixed(1)}M</p>
                    </div>
                 </div>
                 
                 <div className="border-t border-slate-100 pt-4">
                    <h4 className="font-semibold mb-2 text-sm">Active Resources</h4>
                    {INITIAL_RESOURCES.filter(r => r.districtId === activeDistrict.id).length > 0 ? (
                      <ul className="space-y-2">
                         {INITIAL_RESOURCES.filter(r => r.districtId === activeDistrict.id).map(r => (
                           <li key={r.id} className="flex justify-between text-sm bg-blue-50 p-2 rounded text-blue-800">
                             <span>{r.type}</span>
                             <span className="font-bold">{r.quantity}</span>
                           </li>
                         ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-400 italic">No resources currently tracked here.</p>
                    )}
                 </div>
               </>
             ) : (
               <div className="text-center text-slate-400 mt-10">
                 <p>Click on a map marker to view detailed analytics for that district.</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

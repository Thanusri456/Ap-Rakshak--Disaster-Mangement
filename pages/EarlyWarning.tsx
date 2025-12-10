import React, { useState } from 'react';
import { AP_DISTRICTS } from '../services/data';
import { predictDisasterImpact } from '../services/gemini';
import { CloudRain, Wind, Thermometer, BrainCircuit, AlertOctagon } from 'lucide-react';

const EarlyWarning: React.FC = () => {
  const [predictions, setPredictions] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const generatePrediction = async (districtId: string) => {
    const district = AP_DISTRICTS.find(d => d.id === districtId);
    if (!district) return;

    setLoading(prev => ({ ...prev, [districtId]: true }));
    const result = await predictDisasterImpact(district);
    setPredictions(prev => ({ ...prev, [districtId]: result }));
    setLoading(prev => ({ ...prev, [districtId]: false }));
  };

  return (
    <div className="space-y-6 pb-6">
      <div className="flex items-center space-x-2 mb-4">
        <AlertOctagon className="w-8 h-8 text-orange-600" />
        <h2 className="text-2xl font-bold text-slate-800">AI Early Warning System</h2>
      </div>
      <p className="text-slate-600">
        Real-time weather data monitoring for Andhra Pradesh combined with Generative AI predictive modeling for flood and cyclone alerts.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AP_DISTRICTS.map((district) => (
          <div key={district.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className={`p-4 border-b border-slate-100 flex justify-between items-center ${
                district.alertLevel === 'Critical' ? 'bg-red-50' : 'bg-slate-50'
            }`}>
               <h3 className="font-bold text-slate-800">{district.name}</h3>
               <span className={`text-xs px-2 py-1 rounded font-bold ${
                  district.alertLevel === 'Critical' ? 'bg-red-200 text-red-800' : 
                  district.alertLevel === 'Warning' ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'
               }`}>
                  {district.alertLevel}
               </span>
            </div>
            
            <div className="p-4 grid grid-cols-3 gap-2 text-center text-sm">
                <div>
                   <Thermometer className="w-5 h-5 mx-auto text-red-400 mb-1" />
                   <span className="font-semibold">{district.weather.temp}°C</span>
                </div>
                <div>
                   <CloudRain className="w-5 h-5 mx-auto text-blue-400 mb-1" />
                   <span className="font-semibold">{district.weather.rainfall}mm</span>
                </div>
                <div>
                   <Wind className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                   <span className="font-semibold">{district.weather.windSpeed}km/h</span>
                </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100">
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                 <BrainCircuit className="w-4 h-4 mr-1" /> Gemini Prediction
               </h4>
               
               {predictions[district.id] ? (
                 <p className="text-sm text-slate-700 bg-white p-3 rounded border border-slate-200">
                    {predictions[district.id]}
                 </p>
               ) : (
                 <button
                   onClick={() => generatePrediction(district.id)}
                   disabled={loading[district.id]}
                   className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-sm font-medium transition-colors"
                 >
                    {loading[district.id] ? 'Analyzing...' : 'Generate AI Forecast'}
                 </button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EarlyWarning;

import React, { useState } from 'react';
import { Radio, MapPin, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const SOS: React.FC = () => {
  const [status, setStatus] = useState<'IDLE' | 'LOCATING' | 'SENDING' | 'SENT'>('IDLE');
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);

  const handleSOS = () => {
    setStatus('LOCATING');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setStatus('SENDING');
          
          // Simulate API delay
          setTimeout(() => {
            setStatus('SENT');
          }, 2000);
        },
        (error) => {
          alert('Could not get location. Ensure GPS is on.');
          setStatus('IDLE');
        }
      );
    } else {
      alert('Geolocation not supported');
      setStatus('IDLE');
    }
  };

  return (
    <div className="max-w-md mx-auto h-full flex flex-col items-center justify-center space-y-8 p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">EMERGENCY SOS</h2>
        <p className="text-slate-500 mt-2">Press the button below to broadcast your location to AP Disaster Response Force.</p>
      </div>

      <button
        onClick={handleSOS}
        disabled={status !== 'IDLE'}
        className={`
          relative w-64 h-64 rounded-full flex flex-col items-center justify-center
          transition-all duration-300 transform active:scale-95 shadow-2xl
          ${status === 'SENT' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-600 hover:bg-red-700'}
        `}
      >
        {status === 'IDLE' && (
          <>
            <Radio className="w-20 h-20 text-white mb-2" />
            <span className="text-2xl font-black text-white tracking-widest">HELP ME</span>
          </>
        )}
        {status === 'LOCATING' && (
          <>
            <Loader2 className="w-16 h-16 text-white animate-spin mb-2" />
            <span className="text-white font-bold">Locating GPS...</span>
          </>
        )}
        {status === 'SENDING' && (
          <>
            <Loader2 className="w-16 h-16 text-white animate-spin mb-2" />
            <span className="text-white font-bold">Sending Alert...</span>
          </>
        )}
        {status === 'SENT' && (
          <>
            <CheckCircle className="w-20 h-20 text-white mb-2" />
            <span className="text-xl font-bold text-white">ALERT SENT</span>
          </>
        )}
        
        {/* Pulse Effect */}
        {(status === 'IDLE' || status === 'SENDING') && (
           <span className="absolute w-full h-full rounded-full bg-red-500 opacity-20 animate-ping"></span>
        )}
      </button>

      {status === 'SENT' && coords && (
        <div className="bg-white p-4 rounded-lg shadow-md border border-slate-200 w-full animate-fade-in">
          <div className="flex items-center text-green-600 mb-2 font-bold">
            <CheckCircle className="w-5 h-5 mr-2" />
            Response Team Notified
          </div>
          <div className="flex items-center text-slate-500 text-sm">
             <MapPin className="w-4 h-4 mr-2" />
             Lat: {coords.lat.toFixed(4)}, Lng: {coords.lng.toFixed(4)}
          </div>
          <p className="mt-2 text-xs text-slate-400">
             Stay where you are if safe. A rescue team is being routed to your coordinates on the AP grid.
          </p>
          <button 
             onClick={() => setStatus('IDLE')}
             className="mt-4 text-blue-600 text-sm hover:underline w-full text-center"
          >
            Send New Alert
          </button>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800 flex items-start">
         <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
         <p>Only use this in life-threatening emergencies. False alarms are punishable by law.</p>
      </div>
    </div>
  );
};

export default SOS;

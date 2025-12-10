import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { District, AlertLevel, SOSAlert } from '../types';

interface APMapProps {
  districts: District[];
  sosAlerts: SOSAlert[];
  onDistrictSelect: (district: District) => void;
}

const APMap: React.FC<APMapProps> = ({ districts, sosAlerts, onDistrictSelect }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapRef.current) {
      // Initialize map focused on Andhra Pradesh
      mapRef.current = L.map(mapContainerRef.current).setView([15.9129, 79.7400], 7);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(mapRef.current);
    }

    // Cleanup markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    // Custom Icons
    const getIcon = (color: string) => L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color};"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const sosIcon = L.divIcon({
      className: 'sos-icon',
      html: `<div class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></div><div class="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-white"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    // Add District Markers
    districts.forEach(d => {
      let color = '#22c55e'; // Green
      if (d.alertLevel === AlertLevel.WARNING) color = '#f59e0b'; // Orange
      if (d.alertLevel === AlertLevel.CRITICAL) color = '#ef4444'; // Red

      const marker = L.marker([d.coords.lat, d.coords.lng], { icon: getIcon(color) })
        .addTo(mapRef.current!)
        .bindPopup(`
          <div class="p-2">
            <h3 class="font-bold text-lg">${d.name}</h3>
            <p>Status: <span style="color:${color}" class="font-bold">${d.alertLevel}</span></p>
            <p>Rain: ${d.weather.rainfall}mm</p>
            <button id="btn-${d.id}" class="mt-2 bg-blue-500 text-white px-2 py-1 rounded text-xs w-full">View Details</button>
          </div>
        `);
      
      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-${d.id}`);
        if (btn) btn.onclick = () => onDistrictSelect(d);
      });

      markersRef.current.push(marker);

      // Add a circle for critical zones
      if (d.alertLevel === AlertLevel.CRITICAL) {
        L.circle([d.coords.lat, d.coords.lng], {
          color: 'red',
          fillColor: '#f03',
          fillOpacity: 0.2,
          radius: 40000 // 40km radius
        }).addTo(mapRef.current!);
      }
    });

    // Add SOS Markers
    sosAlerts.forEach(sos => {
       const marker = L.marker([sos.coords.lat, sos.coords.lng], { icon: sosIcon })
        .addTo(mapRef.current!)
        .bindPopup(`<strong class="text-red-600">SOS SIGNAL</strong><br/>Timestamp: ${new Date(sos.timestamp).toLocaleTimeString()}`);
       markersRef.current.push(marker);
    });

  }, [districts, sosAlerts, onDistrictSelect]);

  return <div ref={mapContainerRef} className="w-full h-full rounded-xl overflow-hidden shadow-inner bg-slate-200" />;
};

export default APMap;

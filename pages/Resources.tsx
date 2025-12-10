import React from 'react';
import { INITIAL_RESOURCES, AP_DISTRICTS } from '../services/data';
import { Package, Truck, Activity } from 'lucide-react';

const Resources: React.FC = () => {
  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Resource Allocation Grid</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          + Add New Shipment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-2">
               <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Package /></div>
               <h3 className="font-semibold">Food Packets</h3>
            </div>
            <p className="text-2xl font-bold">12,500</p>
            <p className="text-xs text-green-500 font-medium">+500 added today</p>
         </div>
         <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-2">
               <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Truck /></div>
               <h3 className="font-semibold">Vehicles Available</h3>
            </div>
            <p className="text-2xl font-bold">45</p>
            <p className="text-xs text-orange-500 font-medium">8 in transit</p>
         </div>
         <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-2">
               <div className="bg-red-100 p-2 rounded-lg text-red-600"><Activity /></div>
               <h3 className="font-semibold">Medical Kits</h3>
            </div>
            <p className="text-2xl font-bold">2,100</p>
            <p className="text-xs text-slate-500 font-medium">Stock stable</p>
         </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold text-slate-600">Resource ID</th>
                <th className="p-4 font-semibold text-slate-600">Type</th>
                <th className="p-4 font-semibold text-slate-600">Quantity</th>
                <th className="p-4 font-semibold text-slate-600">Assigned District</th>
                <th className="p-4 font-semibold text-slate-600">Status</th>
                <th className="p-4 font-semibold text-slate-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INITIAL_RESOURCES.map((res) => {
                 const districtName = AP_DISTRICTS.find(d => d.id === res.districtId)?.name || 'Unknown';
                 return (
                  <tr key={res.id} className="hover:bg-slate-50">
                    <td className="p-4 font-mono text-xs text-slate-500">#{res.id.toUpperCase()}</td>
                    <td className="p-4 font-medium">{res.type}</td>
                    <td className="p-4">{res.quantity}</td>
                    <td className="p-4">{districtName}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        res.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="p-4">
                       <button className="text-blue-600 hover:underline">Reassign</button>
                    </td>
                  </tr>
                 );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Resources;

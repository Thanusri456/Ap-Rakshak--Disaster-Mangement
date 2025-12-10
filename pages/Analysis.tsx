import React, { useState } from 'react';
import { Camera, Upload, Loader2, AlertTriangle, Check, FileText } from 'lucide-react';
import { analyzeDamageImage } from '../services/gemini';
import { AP_DISTRICTS } from '../services/data';
import { AnalysisReport } from '../types';

const Analysis: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState(AP_DISTRICTS[0].id);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Partial<AnalysisReport> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setReport(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!imagePreview) return;
    
    setLoading(true);
    setError(null);

    try {
      const result = await analyzeDamageImage(imagePreview, selectedDistrict);
      setReport(result);
    } catch (err) {
      setError("Analysis failed. Please ensure API Key is set and image is valid.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full overflow-y-auto pb-6">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <h2 className="text-xl font-bold mb-4 flex items-center">
             <Camera className="mr-2 text-blue-600" /> Upload Disaster Footage
           </h2>
           
           <div className="mb-4">
             <label className="block text-sm font-medium text-slate-700 mb-1">Select AP District</label>
             <select 
                value={selectedDistrict} 
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-md bg-white"
             >
                {AP_DISTRICTS.map(d => (
                   <option key={d.id} value={d.id}>{d.name}</option>
                ))}
             </select>
           </div>

           <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors relative">
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-sm" />
              ) : (
                <div className="text-slate-400">
                   <Upload className="w-12 h-12 mx-auto mb-2" />
                   <p>Click or drag to upload drone/CCTV image</p>
                </div>
              )}
           </div>

           <button
             onClick={runAnalysis}
             disabled={!imagePreview || loading}
             className={`mt-4 w-full py-3 rounded-lg font-bold flex items-center justify-center ${
               !imagePreview ? 'bg-slate-200 text-slate-400' : 'bg-blue-600 text-white hover:bg-blue-700'
             }`}
           >
             {loading ? <Loader2 className="animate-spin mr-2" /> : <AlertTriangle className="mr-2" />}
             {loading ? 'Analyzing with Gemini AI...' : 'Run Damage Assessment'}
           </button>
           
           {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
        </div>
      </div>

      <div className="space-y-6">
         {report ? (
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold text-slate-800">AI Damage Report</h2>
                 <span className={`px-3 py-1 rounded-full text-white font-bold text-sm ${
                    (report.damageScore || 0) > 70 ? 'bg-red-500' : (report.damageScore || 0) > 40 ? 'bg-orange-500' : 'bg-green-500'
                 }`}>
                    Severity Score: {report.damageScore}/100
                 </span>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                   <h3 className="font-semibold text-slate-700 mb-1 flex items-center"><FileText className="w-4 h-4 mr-2"/> Summary</h3>
                   <p className="text-slate-600 text-sm leading-relaxed">{report.summary}</p>
                </div>

                <div>
                   <h3 className="font-semibold text-slate-700 mb-2">Identified Hazards</h3>
                   <div className="flex flex-wrap gap-2">
                      {report.hazards?.map((h, i) => (
                         <span key={i} className="bg-red-50 text-red-700 border border-red-100 px-2 py-1 rounded-md text-xs font-medium">
                            {h}
                         </span>
                      ))}
                   </div>
                </div>

                <div>
                   <h3 className="font-semibold text-slate-700 mb-2">Recommended Actions</h3>
                   <ul className="space-y-2">
                      {report.recommendedActions?.map((a, i) => (
                         <li key={i} className="flex items-start text-sm text-slate-600">
                            <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                            {a}
                         </li>
                      ))}
                   </ul>
                </div>

                <button 
                  className="w-full mt-4 border border-blue-600 text-blue-600 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50"
                  onClick={() => alert("Report sent to State Control Room (Mock Action)")}
                >
                   Submit Report to Authority
                </button>
              </div>
           </div>
         ) : (
            <div className="h-full flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
               <div>
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No analysis generated yet.</p>
                  <p className="text-sm">Upload an image and run analysis to see details.</p>
               </div>
            </div>
         )}
      </div>
    </div>
  );
};

export default Analysis;

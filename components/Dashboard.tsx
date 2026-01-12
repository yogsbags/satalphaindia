
import React from 'react';
import { SectorData } from '../types.ts';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardProps {
  data: SectorData;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Helper to safely parse numeric values from strings like "8.2M" or "105.3"
  const parseMetricValue = (val: string | number): number => {
    if (typeof val === 'number') return val;
    const cleaned = val.replace(/[^0-9.-]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  };

  return (
    <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto">
      {/* Top Cards: Key Metrics */}
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.metrics.map((metric, i) => {
          const numericVal = parseMetricValue(metric.value);
          return (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{metric.name}</span>
                <div className={`text-xs font-bold flex items-center gap-1 ${metric.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {metric.change >= 0 ? '↑' : '↓'} {Math.abs(metric.change)}%
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-100">{metric.value}</span>
                <span className="text-sm font-medium text-slate-500">{metric.unit || ''}</span>
              </div>
              <div className="mt-4 h-12 w-full opacity-50 group-hover:opacity-100 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      {v: numericVal * 0.85}, 
                      {v: numericVal * 0.95}, 
                      {v: numericVal * 0.92}, 
                      {v: numericVal * 1.05}, 
                      {v: numericVal}
                    ]}>
                      <Line type="monotone" dataKey="v" stroke={metric.change >= 0 ? "#10b981" : "#f43f5e"} strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Signal Watchlist */}
      <div className="col-span-12 lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100 uppercase tracking-tight flex items-center gap-2">
             Watchlist & Signals
             <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">REAL-TIME</span>
          </h2>
          <div className="flex gap-2">
            <button className="p-2 bg-slate-800 rounded hover:bg-slate-700"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg></button>
            <button className="p-2 bg-slate-800 rounded hover:bg-slate-700"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></button>
          </div>
        </div>
        <div className="divide-y divide-slate-800">
          {data.watchlist.map((company, i) => (
            <div key={i} className="p-6 hover:bg-slate-800/30 transition-colors flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                   <span className="font-bold text-slate-100">{company.symbol}</span>
                   <span className="text-xs text-slate-500 font-medium">{company.name}</span>
                </div>
                <p className="text-sm text-slate-400 line-clamp-1 pr-4">{company.rationale}</p>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Confidence</div>
                  <div className="text-sm font-bold text-slate-100">{company.confidence}%</div>
                </div>
                <div className={`px-4 py-2 rounded-lg text-xs font-bold tracking-widest min-w-[80px] text-center ${
                  company.signal === 'LONG' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  company.signal === 'SHORT' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                  'bg-slate-700 text-slate-300'
                }`}>
                  {company.signal}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Side Panel: Map & Prediction */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden h-[300px]">
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-4">Gis Alpha Activity</h2>
          {/* Mock Map Placeholder */}
          <div className="absolute inset-0 bg-[url('https://picsum.photos/800/600?grayscale')] bg-cover opacity-20 hover:opacity-30 transition-opacity"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center">
             <div className="relative">
                <div className="absolute -top-4 -left-4 w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                <div className="absolute top-12 left-16 w-3 h-3 bg-rose-500 rounded-full animate-pulse shadow-lg shadow-rose-500/50"></div>
                <div className="absolute top-32 -left-8 w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                <div className="absolute top-24 left-32 w-5 h-5 bg-blue-500 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
                <div className="w-48 h-48 border border-emerald-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
             </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
             <span>731 Districts Scanned</span>
             <span>Refreshed 2m ago</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-6">Earnings Predictor</h2>
          <div className="space-y-4">
             {data.watchlist.slice(0, 2).map((w, i) => (
               <div key={i} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-200">{w.symbol} Q3FY25</span>
                    <span className="text-[10px] font-bold text-emerald-400">BEAT EXPECTED</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${w.confidence}%` }}></div>
                      </div>
                    </div>
                    <span className="text-sm font-bold">{w.confidence}% Prob</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

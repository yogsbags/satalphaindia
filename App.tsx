
import React, { useState, useEffect } from 'react';
import { SectorType, SectorData } from './types.ts';
import { SECTORS } from './constants.tsx';
import Sidebar from './components/Sidebar.tsx';
import Dashboard from './components/Dashboard.tsx';
import GeminiChat from './components/GeminiChat.tsx';

const App: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<SectorType>(SectorType.RETAIL);
  const [currentData, setCurrentData] = useState<SectorData>(SECTORS[0]);

  useEffect(() => {
    const data = SECTORS.find(s => s.id === selectedSector);
    if (data) setCurrentData(data);
  }, [selectedSector]);

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar - Persistent Navigation */}
      <Sidebar 
        selected={selectedSector} 
        onSelect={setSelectedSector} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent uppercase tracking-wider">
              {currentData.id} Alpha Terminal
            </h1>
            <span className="mx-4 h-6 w-px bg-slate-700"></span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-400">{currentData.indexName}:</span>
              <span className="text-sm font-bold text-slate-100">{currentData.indexValue.toLocaleString()}</span>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${currentData.indexChange >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {currentData.indexChange >= 0 ? '+' : ''}{currentData.indexChange}%
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">SATELLITE CORRELATION</span>
                <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${currentData.correlation * 100}%` }}></div>
                </div>
                <span className="text-xs font-bold text-blue-400">{(currentData.correlation * 100).toFixed(0)}%</span>
             </div>
             <div className="flex items-center gap-3">
                <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-md text-xs font-medium transition-colors">EXPORT DATA</button>
                <button className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-md text-xs font-bold text-white transition-colors">GO LIVE</button>
             </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <Dashboard data={currentData} />
        </section>

        {/* Floating Gemini Chatbot */}
        <GeminiChat sector={currentData.id} />
      </main>
    </div>
  );
};

export default App;

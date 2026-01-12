
import React from 'react';
import { SectorType } from '../types.ts';

interface SidebarProps {
  selected: SectorType;
  onSelect: (sector: SectorType) => void;
}

const SectorIcon: React.FC<{ type: SectorType; isSelected: boolean }> = ({ type, isSelected }) => {
  const iconProps = {
    className: `w-5 h-5 transition-colors ${isSelected ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case SectorType.RETAIL:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      );
    case SectorType.AGRICULTURE:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M7 20h10"/><path d="M10 20c5.5-2.5 8-6.4 8-10 0-4.4-3.6-8-8-8s-8 3.6-8 8c0 3.6 2.5 7.5 8 10Z"/><path d="M10 2v18"/>
        </svg>
      );
    case SectorType.INFRASTRUCTURE:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/>
        </svg>
      );
    case SectorType.LOGISTICS:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M10 17h4V2H10z"/><path d="M10 18H5.5a2.5 2.5 0 0 1 0-5H10"/><path d="M14 13h4.5a2.5 2.5 0 0 1 0 5H14"/><path d="M7 6l3 3-3 3"/><path d="M17 6l-3 3 3 3"/>
        </svg>
      );
    case SectorType.MINING:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="m21 7-3-3"/><path d="m5 21 3-3"/><path d="M12 7v5"/><path d="M12 12H7"/><path d="m14.8 12.8 3.5 3.5"/><path d="m9.2 12.8-3.5 3.5"/><path d="m14.8 7.2 3.5-3.5"/><path d="m9.2 7.2-3.5-3.5"/>
        </svg>
      );
    case SectorType.ENERGY:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      );
    case SectorType.AUTO:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
        </svg>
      );
    case SectorType.DEFENCE:
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/>
        </svg>
      );
    default:
      return <div className="w-5 h-5 rounded-full bg-slate-700" />;
  }
};

const Sidebar: React.FC<SidebarProps> = ({ selected, onSelect }) => {
  const sectors = Object.values(SectorType);

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 z-20">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <svg className="w-5 h-5 text-slate-950" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
          </div>
          <span className="font-bold text-lg text-slate-100 tracking-tight">SATALPHA<span className="text-emerald-500">INDIA</span></span>
        </div>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest ml-11">Alternative Data Platform</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <div className="px-3 mb-2">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sectors</h3>
        </div>
        {sectors.map((sector) => {
          const isSelected = selected === sector;
          return (
            <button
              key={sector}
              onClick={() => onSelect(sector)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                isSelected 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
              }`}
            >
              <SectorIcon type={sector} isSelected={isSelected} />
              {sector}
              {isSelected && (
                <div className="ml-auto w-1 h-4 bg-emerald-500 rounded-full shadow-sm shadow-emerald-500"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 bg-slate-950/50 border-t border-slate-800">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Status</span>
            <div className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-medium">
               <span className="text-slate-400">Sentinel-2 (Optical)</span>
               <span className="text-emerald-400">Active</span>
            </div>
            <div className="flex justify-between text-[10px] font-medium">
               <span className="text-slate-400">ISRO Cartosat-3</span>
               <span className="text-emerald-400">Active</span>
            </div>
            <div className="flex justify-between text-[10px] font-medium">
               <span className="text-slate-400">Sentinel-1 (SAR)</span>
               <span className="text-amber-400">Processing</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

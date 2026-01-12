
import { SectorType, SectorData } from './types.ts';

export const SECTORS: SectorData[] = [
  {
    id: SectorType.RETAIL,
    indexName: 'Nifty FMCG Index',
    indexValue: 54320,
    indexChange: 2.3,
    correlation: 0.72,
    watchlist: [
      { symbol: 'HUL', name: 'Hindustan Unilever', signal: 'LONG', confidence: 83, rationale: 'Parking lot occupancy +12% YoY across 400 stockists.' },
      { symbol: 'ITC', name: 'ITC Limited', signal: 'HOLD', confidence: 65, rationale: 'Warehouse activity stable; rural reach expansion on track.' },
      { symbol: 'NESTLEIND', name: 'Nestle India', signal: 'LONG', confidence: 78, rationale: 'Production line thermal intensity suggests supply chain ramp-up.' }
    ],
    metrics: [
      { name: 'Avg. Parking Occupancy', value: 67, change: 8.4, unit: '%', correlation: 0.72 },
      { name: 'Warehouse Activity Index', value: 105.3, change: 2.1, correlation: 0.68 },
      { name: 'New Store Construction', value: 12, change: 15, unit: 'Sites', correlation: 0.82 }
    ]
  },
  {
    id: SectorType.AGRICULTURE,
    indexName: 'NCDEX Agri Index',
    indexValue: 4850,
    indexChange: 2.3,
    correlation: 0.81,
    watchlist: [
      { symbol: 'UPL', name: 'UPL Ltd', signal: 'SHORT', confidence: 72, rationale: 'Cotton pest detected in Gujarat; pesticide demand surge offset by lower acreage.' },
      { symbol: 'COROMANDEL', name: 'Coromandel Intl', signal: 'LONG', confidence: 81, rationale: 'Strong Rabi planting detected in MP; soil moisture +15% vs normal.' }
    ],
    metrics: [
      { name: 'Crop Acreage (Soybean)', value: '8.2M', change: 8.2, unit: 'Ha', correlation: 0.81 },
      { name: 'NDVI Vegetation Health', value: -1.2, change: -5.4, unit: 'σ', correlation: 0.78 },
      { name: 'Soil Moisture Level', value: 88, change: -15, unit: '%', correlation: 0.75 }
    ]
  },
  {
    id: SectorType.INFRASTRUCTURE,
    indexName: 'Nifty Infra Index',
    indexValue: 8420,
    indexChange: 1.1,
    correlation: 0.85,
    watchlist: [
      { symbol: 'L&T', name: 'Larsen & Toubro', signal: 'LONG', confidence: 91, rationale: 'Cement arrival at major highway projects +22% MoM.' },
      { symbol: 'IRB', name: 'IRB Infra', signal: 'HOLD', confidence: 70, rationale: 'Toll plaza traffic steady; construction pace at Samruddhi corridor normalized.' }
    ],
    metrics: [
      { name: 'Highway Progress Rate', value: 34, change: 12.4, unit: 'Km/Day', correlation: 0.89 },
      { name: 'Bridge Piling Activity', value: 88, change: 5.2, unit: 'Sites', correlation: 0.82 },
      { name: 'Heavy Equipment Pulse', value: 112, change: 8.5, unit: 'Index', correlation: 0.85 }
    ]
  },
  {
    id: SectorType.LOGISTICS,
    indexName: 'Nifty Logistics Index',
    indexValue: 12450,
    indexChange: 1.8,
    correlation: 0.82,
    watchlist: [
      { symbol: 'ADANIPORTS', name: 'Adani Ports', signal: 'LONG', confidence: 88, rationale: 'Mundra TEU throughput +18% WoW; Berth occupancy at 92%.' },
      { symbol: 'DELHIVERY', name: 'Delhivery', signal: 'HOLD', confidence: 55, rationale: 'Festive build-up at warehouses delayed by 2 weeks.' }
    ],
    metrics: [
      { name: 'Port Container Tonnage', value: '1.2M', change: 8.3, unit: 'TEU', correlation: 0.88 },
      { name: 'Truck Hub Movement', value: 450, change: 12.5, unit: 'Units/Hr', correlation: 0.75 },
      { name: 'Warehouse Utilization', value: 78, change: -4.2, unit: '%', correlation: 0.80 }
    ]
  },
  {
    id: SectorType.MINING,
    indexName: 'Nifty Metal Index',
    indexValue: 9150,
    indexChange: -0.8,
    correlation: 0.79,
    watchlist: [
      { symbol: 'TATASTEEL', name: 'Tata Steel', signal: 'SHORT', confidence: 68, rationale: 'Iron ore pit excavation slowed by unseasonal rains in Odisha.' },
      { symbol: 'VEDL', name: 'Vedanta Ltd', signal: 'LONG', confidence: 74, rationale: 'Refinery expansion thermal footprint suggests early commissioning.' }
    ],
    metrics: [
      { name: 'Pit Excavation Volume', value: '450K', change: -12.4, unit: 'm3', correlation: 0.81 },
      { name: 'Ore Stockpile Heights', value: 12.4, change: 2.1, unit: 'm', correlation: 0.76 },
      { name: 'Haul Road Usage', value: 880, change: -5.4, unit: 'Trucks', correlation: 0.79 }
    ]
  },
  {
    id: SectorType.ENERGY,
    indexName: 'Nifty Energy Index',
    indexValue: 39420,
    indexChange: 0.5,
    correlation: 0.88,
    watchlist: [
      { symbol: 'NTPC', name: 'NTPC Limited', signal: 'LONG', confidence: 85, rationale: 'Plume intensity at Dadri suggests peak load operation sustained.' },
      { symbol: 'RELIANCE', name: 'Reliance Industries', signal: 'HOLD', confidence: 62, rationale: 'Jamnagar refinery maintenance cycle likely extending by 4 days.' }
    ],
    metrics: [
      { name: 'Thermal Plant Emissions', value: 92.4, change: 4.8, unit: 'Index', correlation: 0.92 },
      { name: 'Solar Farm Irradiance', value: 840, change: 2.1, unit: 'W/m2', correlation: 0.78 },
      { name: 'Grid Transformer Heat', value: 68, change: 11.2, unit: '°C', correlation: 0.85 }
    ]
  },
  {
    id: SectorType.AUTO,
    indexName: 'Nifty Auto Index',
    indexValue: 24150,
    indexChange: 1.5,
    correlation: 0.74,
    watchlist: [
      { symbol: 'MARUTI', name: 'Maruti Suzuki', signal: 'LONG', confidence: 82, rationale: 'Factory inventory clearing fast; showroom footfall proxy +18%.' },
      { symbol: 'M&M', name: 'Mahindra & Mahindra', signal: 'LONG', confidence: 79, rationale: 'Farm equipment yard occupancy -15% (strong off-take).' }
    ],
    metrics: [
      { name: 'Plant Yard Inventory', value: 12400, change: -18.2, unit: 'Units', correlation: 0.84 },
      { name: 'Showroom Occupancy', value: 45, change: 22.4, unit: '%', correlation: 0.68 },
      { name: 'Carrier Truck Outflow', value: 420, change: 15.1, unit: 'Units/Day', correlation: 0.79 }
    ]
  },
  {
    id: SectorType.DEFENCE,
    indexName: 'Nifty Defence Index',
    indexValue: 12850,
    indexChange: 1.2,
    correlation: 0.77,
    watchlist: [
      { symbol: 'HAL', name: 'Hindustan Aeronautics', signal: 'LONG', confidence: 80, rationale: 'Tejas production rate 4.2/month; test flights at 5/week.' },
      { symbol: 'BEL', name: 'Bharat Electronics', signal: 'HOLD', confidence: 60, rationale: 'SMT lines stable; waiting for large export order confirmation.' }
    ],
    metrics: [
      { name: 'Production Ramp Rate', value: 4.2, change: 10.5, unit: 'Acft/Mo', correlation: 0.77 },
      { name: 'Test Range Activity', value: 15, change: 20, unit: 'Events', correlation: 0.84 },
      { name: 'Indigenization Score', value: 58, change: 5, unit: '%', correlation: 0.65 }
    ]
  }
];

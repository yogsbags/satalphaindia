
export enum SectorType {
  RETAIL = 'Retail & FMCG',
  AGRICULTURE = 'Agriculture',
  INFRASTRUCTURE = 'Infrastructure',
  LOGISTICS = 'Logistics',
  MINING = 'Metals & Mining',
  ENERGY = 'Energy & Power',
  AUTO = 'Automobiles',
  DEFENCE = 'Defence & Aerospace'
}

export interface Metric {
  name: string;
  value: string | number;
  change: number;
  unit?: string;
  correlation: number;
}

export interface CompanySignal {
  symbol: string;
  name: string;
  signal: 'LONG' | 'SHORT' | 'HOLD';
  confidence: number;
  rationale: string;
  targetPrice?: string;
}

export interface SectorData {
  id: SectorType;
  indexName: string;
  indexValue: number;
  indexChange: number;
  correlation: number;
  watchlist: CompanySignal[];
  metrics: Metric[];
}

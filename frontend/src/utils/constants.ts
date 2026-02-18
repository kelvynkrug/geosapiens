import { AssetCategory, AssetStatus } from '../types/asset';

export const CATEGORY_LABELS: Record<AssetCategory, string> = {
  COMPUTER: 'Computador',
  NOTEBOOK: 'Notebook',
  MONITOR: 'Monitor',
  PERIPHERAL: 'Periférico',
  NETWORK: 'Rede',
  SERVER: 'Servidor',
  PRINTER: 'Impressora',
  PHONE: 'Telefone',
};

export const STATUS_LABELS: Record<AssetStatus, string> = {
  AVAILABLE: 'Disponível',
  IN_USE: 'Em Uso',
  MAINTENANCE: 'Em Manutenção',
  DISPOSED: 'Descartado',
  IN_STOCK: 'Em Estoque',
};

export const STATUS_COLORS: Record<AssetStatus, string> = {
  AVAILABLE: '#059669',
  IN_USE: '#4F46E5',
  MAINTENANCE: '#D97706',
  DISPOSED: '#DC2626',
  IN_STOCK: '#64748B',
};

export const CATEGORIES = Object.keys(CATEGORY_LABELS) as AssetCategory[];
export const STATUSES = Object.keys(STATUS_LABELS) as AssetStatus[];

export const DEFAULT_PAGE_SIZE = 10;

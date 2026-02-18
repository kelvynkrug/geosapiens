export type AssetCategory =
  | 'COMPUTER' | 'NOTEBOOK' | 'MONITOR' | 'PERIPHERAL'
  | 'NETWORK' | 'SERVER' | 'PRINTER' | 'PHONE';

export type AssetStatus =
  | 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'DISPOSED' | 'IN_STOCK';

export interface Asset {
  id: number;
  name: string;
  serialNumber: string;
  acquisitionDate: string;
  category: AssetCategory;
  status: AssetStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AssetFormData {
  name: string;
  serialNumber: string;
  acquisitionDate: string;
  category: AssetCategory | '';
  status: AssetStatus | '';
}

export interface AssetQueryParams {
  page: number;
  size: number;
  sort: string;
  search?: string;
  category?: AssetCategory;
  status?: AssetStatus;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface AssetStats {
  total: number;
  available: number;
  inUse: number;
  maintenance: number;
  disposed: number;
  inStock: number;
}

export interface ApiErrorResponse {
  status: number;
  error: string;
  message: string;
  fieldErrors?: Record<string, string>;
}

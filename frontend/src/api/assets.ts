import apiClient from './client';
import { Asset, AssetFormData, AssetQueryParams, AssetStats, PageResponse } from '../types/asset';

export async function fetchAssets(params: AssetQueryParams): Promise<PageResponse<Asset>> {
  const { data } = await apiClient.get('/assets', { params });
  return data;
}

export async function fetchAsset(id: number): Promise<Asset> {
  const { data } = await apiClient.get(`/assets/${id}`);
  return data;
}

export async function createAsset(payload: AssetFormData): Promise<Asset> {
  const { data } = await apiClient.post('/assets', payload);
  return data;
}

export async function updateAsset(id: number, payload: AssetFormData): Promise<Asset> {
  const { data } = await apiClient.put(`/assets/${id}`, payload);
  return data;
}

export async function deleteAsset(id: number): Promise<void> {
  await apiClient.delete(`/assets/${id}`);
}

export async function fetchAssetStats(): Promise<AssetStats> {
  const { data } = await apiClient.get('/assets/stats');
  return data;
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAssets, fetchAsset, fetchAssetStats, createAsset, updateAsset, deleteAsset } from '../api/assets';
import { AssetFormData, AssetQueryParams } from '../types/asset';

const ASSETS_KEY = 'assets';
const STATS_KEY = 'assets-stats';

export function useAssets(params: AssetQueryParams) {
  return useQuery({
    queryKey: [ASSETS_KEY, params],
    queryFn: () => fetchAssets(params),
    staleTime: 30_000,
  });
}

export function useAssetStats() {
  return useQuery({
    queryKey: [STATS_KEY],
    queryFn: fetchAssetStats,
    staleTime: 30_000,
  });
}

export function useAsset(id: number) {
  return useQuery({
    queryKey: [ASSETS_KEY, id],
    queryFn: () => fetchAsset(id),
    enabled: !!id,
  });
}

export function useCreateAsset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAsset,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ASSETS_KEY] });
      queryClient.invalidateQueries({ queryKey: [STATS_KEY] });
    },
  });
}

export function useUpdateAsset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: AssetFormData }) => updateAsset(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ASSETS_KEY] });
      queryClient.invalidateQueries({ queryKey: [STATS_KEY] });
    },
  });
}

export function useDeleteAsset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAsset,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ASSETS_KEY] });
      queryClient.invalidateQueries({ queryKey: [STATS_KEY] });
    },
  });
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardTemplate from '../templates/DashboardTemplate';
import DashboardHeader from '../organisms/DashboardHeader';
import StatsBar from '../organisms/StatsBar';
import AssetFilters from '../organisms/AssetFilters';
import AssetTable from '../organisms/AssetTable';
import ConfirmDialog from '../organisms/ConfirmDialog';
import { useAssets, useDeleteAsset } from '../../hooks/useAssets';
import { useDebounce } from '../../hooks/useDebounce';
import { Asset, AssetCategory, AssetStatus } from '../../types/asset';
import { DEFAULT_PAGE_SIZE } from '../../utils/constants';

export default function AssetsListPage() {
  const navigate = useNavigate();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(DEFAULT_PAGE_SIZE);
  const [sort, setSort] = useState('name,asc');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<AssetCategory | ''>('');
  const [status, setStatus] = useState<AssetStatus | ''>('');
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const debouncedSearch = useDebounce(search);

  const { data, isLoading } = useAssets({
    page,
    size,
    sort,
    search: debouncedSearch || undefined,
    category: category || undefined,
    status: status || undefined,
  });

  const deleteMutation = useDeleteAsset();

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(0);
  };

  const handleCategoryChange = (value: AssetCategory | '') => {
    setCategory(value);
    setPage(0);
  };

  const handleStatusChange = (value: AssetStatus | '') => {
    setStatus(value);
    setPage(0);
  };

  const handleSizeChange = (newSize: number) => {
    setSize(newSize);
    setPage(0);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setSnackbar({ open: true, message: 'Ativo excluído com sucesso', severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: 'Erro ao excluir ativo', severity: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <DashboardTemplate
      header={
        <DashboardHeader
          title="Ativos"
          actionLabel="Novo"
          onAction={() => navigate('/assets/new')}
        />
      }
      stats={
        <StatsBar
          activeStatus={status}
          onStatusChange={handleStatusChange}
        />
      }
      filters={
        <AssetFilters
          search={search}
          category={category}
          status={status}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onStatusChange={handleStatusChange}
        />
      }
      content={
        <AssetTable
          assets={data?.content ?? []}
          totalElements={data?.totalElements ?? 0}
          page={page}
          size={size}
          sort={sort}
          onPageChange={setPage}
          onSizeChange={handleSizeChange}
          onSortChange={setSort}
          onEdit={(id) => navigate(`/assets/${id}/edit`)}
          onDelete={setDeleteTarget}
          loading={isLoading}
        />
      }
      dialog={
        <ConfirmDialog
          open={!!deleteTarget}
          title="Excluir Ativo"
          message={`Deseja excluir "${deleteTarget?.name}"? Esta ação não pode ser desfeita.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteMutation.isPending}
        />
      }
      snackbar={snackbar}
      onSnackbarClose={() => setSnackbar((previousState) => ({ ...previousState, open: false }))}
    />
  );
}

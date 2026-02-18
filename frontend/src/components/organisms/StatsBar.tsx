import { Stack } from '@mui/material';
import DevicesIcon from '@mui/icons-material/Devices';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PersonIcon from '@mui/icons-material/Person';
import BuildIcon from '@mui/icons-material/Build';
import InventoryIcon from '@mui/icons-material/Inventory';
import StatCard from '../molecules/StatCard';
import { AssetStatus } from '../../types/asset';
import { useAssetStats } from '../../hooks/useAssets';

interface StatsBarProps {
  activeStatus: AssetStatus | '';
  onStatusChange: (status: AssetStatus | '') => void;
}

export default function StatsBar({ activeStatus, onStatusChange }: StatsBarProps) {
  const { data: stats } = useAssetStats();

  const toggleStatusFilter = (targetStatus: AssetStatus) =>
    onStatusChange(activeStatus === targetStatus ? '' : targetStatus);

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <StatCard
        title="Total de Ativos"
        value={stats?.total ?? 0}
        icon={<DevicesIcon />}
        color="#4F46E5"
        active={activeStatus === ''}
        onClick={() => onStatusChange('')}
      />
      <StatCard
        title="Disponíveis"
        value={stats?.available ?? 0}
        icon={<CheckCircleOutlineIcon />}
        color="#059669"
        active={activeStatus === 'AVAILABLE'}
        onClick={() => toggleStatusFilter('AVAILABLE')}
      />
      <StatCard
        title="Em Uso"
        value={stats?.inUse ?? 0}
        icon={<PersonIcon />}
        color="#2563EB"
        active={activeStatus === 'IN_USE'}
        onClick={() => toggleStatusFilter('IN_USE')}
      />
      <StatCard
        title="Manutenção"
        value={stats?.maintenance ?? 0}
        icon={<BuildIcon />}
        color="#D97706"
        active={activeStatus === 'MAINTENANCE'}
        onClick={() => toggleStatusFilter('MAINTENANCE')}
      />
      <StatCard
        title="Em Estoque"
        value={stats?.inStock ?? 0}
        icon={<InventoryIcon />}
        color="#64748B"
        active={activeStatus === 'IN_STOCK'}
        onClick={() => toggleStatusFilter('IN_STOCK')}
      />
    </Stack>
  );
}

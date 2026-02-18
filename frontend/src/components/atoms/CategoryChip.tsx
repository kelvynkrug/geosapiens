import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ComputerIcon from '@mui/icons-material/Computer';
import LaptopIcon from '@mui/icons-material/Laptop';
import DesktopWindowsIcon from '@mui/icons-material/DesktopWindows';
import MouseIcon from '@mui/icons-material/Mouse';
import RouterIcon from '@mui/icons-material/Router';
import DnsIcon from '@mui/icons-material/Dns';
import PrintIcon from '@mui/icons-material/Print';
import PhoneIcon from '@mui/icons-material/Phone';
import { AssetCategory } from '../../types/asset';
import { CATEGORY_LABELS } from '../../utils/constants';

const CATEGORY_CONFIG: Record<AssetCategory, { color: string; icon: React.ReactElement }> = {
  COMPUTER: { color: '#4F46E5', icon: <ComputerIcon sx={{ fontSize: 16 }} /> },
  NOTEBOOK: { color: '#7C3AED', icon: <LaptopIcon sx={{ fontSize: 16 }} /> },
  MONITOR: { color: '#0891B2', icon: <DesktopWindowsIcon sx={{ fontSize: 16 }} /> },
  PERIPHERAL: { color: '#059669', icon: <MouseIcon sx={{ fontSize: 16 }} /> },
  NETWORK: { color: '#D97706', icon: <RouterIcon sx={{ fontSize: 16 }} /> },
  SERVER: { color: '#DC2626', icon: <DnsIcon sx={{ fontSize: 16 }} /> },
  PRINTER: { color: '#64748B', icon: <PrintIcon sx={{ fontSize: 16 }} /> },
  PHONE: { color: '#0D9488', icon: <PhoneIcon sx={{ fontSize: 16 }} /> },
};

interface CategoryChipProps {
  category: AssetCategory;
}

export default function CategoryChip({ category }: CategoryChipProps) {
  const config = CATEGORY_CONFIG[category];

  return (
    <Chip
      icon={config.icon}
      label={CATEGORY_LABELS[category]}
      size="small"
      sx={{
        backgroundColor: alpha(config.color, 0.08),
        color: config.color,
        fontWeight: 600,
        fontSize: '0.7rem',
        border: `1px solid ${alpha(config.color, 0.15)}`,
        '& .MuiChip-icon': {
          color: config.color,
        },
      }}
    />
  );
}

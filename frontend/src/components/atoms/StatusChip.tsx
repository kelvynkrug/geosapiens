import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { AssetStatus } from '../../types/asset';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/constants';

interface StatusChipProps {
  status: AssetStatus;
}

export default function StatusChip({ status }: StatusChipProps) {
  const color = STATUS_COLORS[status];

  return (
    <Chip
      label={STATUS_LABELS[status]}
      size="small"
      sx={{
        backgroundColor: alpha(color, 0.1),
        color,
        fontWeight: 600,
        fontSize: '0.7rem',
        border: `1px solid ${alpha(color, 0.2)}`,
      }}
    />
  );
}

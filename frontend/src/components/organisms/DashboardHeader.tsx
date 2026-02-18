import { Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageTitle from '../atoms/PageTitle';
import Button from '../atoms/Button';

interface DashboardHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function DashboardHeader({ title, actionLabel, onAction }: DashboardHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
      }}
    >
      <PageTitle>{title}</PageTitle>
      {actionLabel && onAction && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAction}
          size="large"
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}

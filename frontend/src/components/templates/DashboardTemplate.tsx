import { ReactNode } from 'react';
import { Box } from '@mui/material';
import FeedbackSnackbar from '../organisms/FeedbackSnackbar';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
}

interface DashboardTemplateProps {
  header: ReactNode;
  stats: ReactNode;
  filters: ReactNode;
  content: ReactNode;
  dialog?: ReactNode;
  snackbar?: SnackbarState;
  onSnackbarClose?: () => void;
}

export default function DashboardTemplate({
  header,
  stats,
  filters,
  content,
  dialog,
  snackbar,
  onSnackbarClose,
}: DashboardTemplateProps) {
  return (
    <Box>
      {header}
      {stats}
      {filters}
      {content}
      {dialog}
      {snackbar && onSnackbarClose && (
        <FeedbackSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={onSnackbarClose}
        />
      )}
    </Box>
  );
}

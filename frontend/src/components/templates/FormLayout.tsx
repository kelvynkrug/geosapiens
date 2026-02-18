import { ReactNode } from 'react';
import { Box, CircularProgress } from '@mui/material';
import PageHeader from '../organisms/PageHeader';
import FeedbackSnackbar from '../organisms/FeedbackSnackbar';

interface SnackbarState {
  open: boolean;
  message: string;
  severity?: 'success' | 'error' | 'warning' | 'info';
}

interface FormLayoutProps {
  title: string;
  isLoading?: boolean;
  children: ReactNode;
  snackbar?: SnackbarState;
  onSnackbarClose?: () => void;
}

export default function FormLayout({ title, isLoading, children, snackbar, onSnackbarClose }: FormLayoutProps) {
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
        <CircularProgress size={48} thickness={3} />
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader
        title={title}
        breadcrumbs={[
          { label: 'Ativos', href: '/' },
          { label: title },
        ]}
      />
      {children}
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

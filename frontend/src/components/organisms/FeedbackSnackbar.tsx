import { Alert, Snackbar, SnackbarProps } from '@mui/material';

interface FeedbackSnackbarProps {
  open: boolean;
  message: string;
  severity?: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  autoHideDuration?: number;
  anchorOrigin?: SnackbarProps['anchorOrigin'];
}

export default function FeedbackSnackbar({
  open,
  message,
  severity = 'success',
  onClose,
  autoHideDuration = 4000,
  anchorOrigin = { vertical: 'bottom', horizontal: 'right' },
}: FeedbackSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={anchorOrigin}
    >
      <Alert severity={severity} variant="filled" elevation={6}>
        {message}
      </Alert>
    </Snackbar>
  );
}

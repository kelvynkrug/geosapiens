import { Stack } from '@mui/material';
import Button from '../atoms/Button';
import { ReactElement } from 'react';

interface FormActionsProps {
  submitLabel: string;
  submitIcon?: ReactElement;
  cancelLabel?: string;
  cancelIcon?: ReactElement;
  isSubmitting?: boolean;
  onCancel: () => void;
}

export default function FormActions({
  submitLabel,
  submitIcon,
  cancelLabel = 'Cancelar',
  cancelIcon,
  isSubmitting,
  onCancel,
}: FormActionsProps) {
  return (
    <Stack direction="row" justifyContent="space-between" sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
      <Button
        variant="outlined"
        onClick={onCancel}
        startIcon={cancelIcon}
        sx={{
          color: 'text.secondary',
          borderColor: 'divider',
          '&:hover': {
            borderColor: 'text.secondary',
            backgroundColor: 'action.hover',
          },
        }}
      >
        {cancelLabel}
      </Button>
      <Button
        type="submit"
        variant="contained"
        disabled={isSubmitting}
        startIcon={submitIcon}
        sx={{ minWidth: 140 }}
      >
        {submitLabel}
      </Button>
    </Stack>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../templates/FormLayout';
import AssetForm from '../organisms/AssetForm';
import { useCreateAsset } from '../../hooks/useAssets';
import { AssetFormData } from '../../types/asset';
import { extractErrorMessage, extractFieldErrors } from '../../utils/errors';

export default function AssetCreatePage() {
  const navigate = useNavigate();
  const createMutation = useCreateAsset();
  const [serverErrors, setServerErrors] = useState<Record<string, string> | undefined>();
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string }>({ open: false, message: '' });

  const handleSubmit = async (formData: AssetFormData) => {
    try {
      setServerErrors(undefined);
      await createMutation.mutateAsync(formData);
      navigate('/');
    } catch (error) {
      const fieldErrors = extractFieldErrors(error);
      if (fieldErrors) {
        setServerErrors(fieldErrors);
      } else {
        setSnackbar({ open: true, message: extractErrorMessage(error) });
      }
    }
  };

  return (
    <FormLayout
      title="Novo Ativo"
      snackbar={{ open: snackbar.open, message: snackbar.message, severity: 'error' }}
      onSnackbarClose={() => setSnackbar({ open: false, message: '' })}
    >
      <AssetForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
        serverErrors={serverErrors}
      />
    </FormLayout>
  );
}

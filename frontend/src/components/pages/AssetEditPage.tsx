import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FormLayout from '../templates/FormLayout';
import AssetForm from '../organisms/AssetForm';
import { useAsset, useUpdateAsset } from '../../hooks/useAssets';
import { AssetFormData } from '../../types/asset';
import { extractErrorMessage, extractFieldErrors } from '../../utils/errors';

export default function AssetEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const assetId = Number(id);

  const { data: asset, isLoading, isError } = useAsset(assetId);
  const updateMutation = useUpdateAsset();
  const [serverErrors, setServerErrors] = useState<Record<string, string> | undefined>();
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string }>({ open: false, message: '' });

  const handleSubmit = async (formData: AssetFormData) => {
    try {
      setServerErrors(undefined);
      await updateMutation.mutateAsync({ id: assetId, data: formData });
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

  if (isError || (!isLoading && !asset)) {
    navigate('/');
    return null;
  }

  const defaultValues: AssetFormData | undefined = asset
    ? {
        name: asset.name,
        serialNumber: asset.serialNumber,
        acquisitionDate: asset.acquisitionDate,
        category: asset.category,
        status: asset.status,
      }
    : undefined;

  return (
    <FormLayout
      title="Editar Ativo"
      isLoading={isLoading}
      snackbar={{ open: snackbar.open, message: snackbar.message, severity: 'error' }}
      onSnackbarClose={() => setSnackbar({ open: false, message: '' })}
    >
      <AssetForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isSubmitting={updateMutation.isPending}
        serverErrors={serverErrors}
      />
    </FormLayout>
  );
}

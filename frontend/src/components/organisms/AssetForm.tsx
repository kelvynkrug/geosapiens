import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Card, CardContent, Grid } from '@mui/material';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
import TextInput from '../atoms/TextInput';
import DateInput from '../atoms/DateInput';
import SelectInput from '../atoms/SelectInput';
import FormField from '../molecules/FormField';
import FormActions from '../molecules/FormActions';
import { AssetFormData } from '../../types/asset';
import { CATEGORIES, CATEGORY_LABELS, STATUSES, STATUS_LABELS } from '../../utils/constants';

const today = new Date().toISOString().split('T')[0];

const schema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres').max(100, 'Máximo 100 caracteres'),
  serialNumber: z.string().min(3, 'Mínimo 3 caracteres').max(50, 'Máximo 50 caracteres'),
  acquisitionDate: z.string().min(1, 'Data de aquisição é obrigatória').refine(
    (dateValue) => dateValue <= today,
    'Data não pode ser futura',
  ),
  category: z.enum(CATEGORIES as unknown as [string, ...string[]], {
    errorMap: () => ({ message: 'Selecione uma categoria' }),
  }),
  status: z.enum(STATUSES as unknown as [string, ...string[]], {
    errorMap: () => ({ message: 'Selecione um status' }),
  }),
});

const categoryOptions = CATEGORIES.map((category) => ({
  value: category,
  label: CATEGORY_LABELS[category],
}));

const statusOptions = STATUSES.map((status) => ({
  value: status,
  label: STATUS_LABELS[status],
}));

interface AssetFormProps {
  defaultValues?: AssetFormData;
  onSubmit: (data: AssetFormData) => Promise<void>;
  isSubmitting: boolean;
  serverErrors?: Record<string, string>;
}

export default function AssetForm({ defaultValues, onSubmit, isSubmitting, serverErrors }: AssetFormProps) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<AssetFormData>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues || {
      name: '',
      serialNumber: '',
      acquisitionDate: '',
      category: '',
      status: '',
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    if (serverErrors) {
      Object.entries(serverErrors).forEach(([field, message]) => {
        setError(field as keyof AssetFormData, { message });
      });
    }
  }, [serverErrors, setError]);

  return (
    <Card sx={{ maxWidth: 720, mx: 'auto', border: '1px solid', borderColor: 'divider' }}>
      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={3}>
            <FormField>
              <TextInput
                label="Nome"
                placeholder="Ex: Dell OptiPlex 7090"
                {...register('name')}
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
              />
            </FormField>
            <FormField>
              <TextInput
                label="Número de Série"
                placeholder="Ex: SN-DELL-001"
                {...register('serialNumber')}
                error={!!errors.serialNumber}
                helperText={errors.serialNumber?.message}
                fullWidth
              />
            </FormField>
            <FormField>
              <DateInput
                label="Data de Aquisição"
                {...register('acquisitionDate')}
                error={!!errors.acquisitionDate}
                helperText={errors.acquisitionDate?.message}
                max={today}
                fullWidth
              />
            </FormField>
            <FormField>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    label="Categoria"
                    options={categoryOptions}
                    error={!!errors.category}
                    helperText={errors.category?.message}
                    fullWidth
                    selectProps={{ ...field }}
                  />
                )}
              />
            </FormField>
            <FormField>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    label="Status"
                    options={statusOptions}
                    error={!!errors.status}
                    helperText={errors.status?.message}
                    fullWidth
                    selectProps={{ ...field }}
                  />
                )}
              />
            </FormField>
          </Grid>

          <FormActions
            submitLabel={isSubmitting ? 'Salvando...' : 'Salvar'}
            submitIcon={<SaveOutlinedIcon />}
            cancelIcon={<CloseIcon />}
            isSubmitting={isSubmitting}
            onCancel={() => navigate('/')}
          />
        </Box>
      </CardContent>
    </Card>
  );
}

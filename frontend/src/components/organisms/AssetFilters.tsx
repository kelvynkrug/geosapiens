import { Box, Stack } from '@mui/material';
import SearchField from '../molecules/SearchField';
import FilterSelect from '../molecules/FilterSelect';
import { AssetCategory, AssetStatus } from '../../types/asset';
import { CATEGORIES, CATEGORY_LABELS, STATUSES, STATUS_LABELS } from '../../utils/constants';

interface AssetFiltersProps {
  search: string;
  category: AssetCategory | '';
  status: AssetStatus | '';
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: AssetCategory | '') => void;
  onStatusChange: (value: AssetStatus | '') => void;
}

const categoryOptions = CATEGORIES.map((category) => ({
  value: category,
  label: CATEGORY_LABELS[category],
}));

const statusOptions = STATUSES.map((status) => ({
  value: status,
  label: STATUS_LABELS[status],
}));

export default function AssetFilters({
  search,
  category,
  status,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
}: AssetFiltersProps) {
  return (
    <Box
      sx={{
        mb: 3,
        p: 2.5,
        backgroundColor: '#FFFFFF',
        borderRadius: 0,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ sm: 'center' }}
      >
        <SearchField
          value={search}
          onChange={onSearchChange}
          placeholder="Buscar por nome ou n° de série"
          sx={{ flex: 2 }}
        />
        <FilterSelect
          label="Categoria"
          value={category}
          options={categoryOptions}
          allLabel="Todas"
          onChange={(selectedValue) => onCategoryChange(selectedValue as AssetCategory | '')}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={statusOptions}
          allLabel="Todos"
          onChange={(selectedValue) => onStatusChange(selectedValue as AssetStatus | '')}
        />
      </Stack>
    </Box>
  );
}

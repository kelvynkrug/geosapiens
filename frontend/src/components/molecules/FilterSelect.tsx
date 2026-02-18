import { useId } from 'react';
import { FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material';

interface FilterSelectOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: FilterSelectOption[];
  allLabel?: string;
  onChange: (value: string) => void;
}

export default function FilterSelect({
  label,
  value,
  options,
  allLabel = 'Todos',
  onChange,
}: FilterSelectProps) {
  const id = useId();
  const labelId = `${id}-label`;

  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value);
  };

  return (
    <FormControl
      size="small"
      sx={{
        flex: { xs: 'auto', sm: 1 },
        minWidth: { xs: '100%', sm: 150 },
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select
        labelId={labelId}
        id={id}
        value={value}
        label={label}
        onChange={handleChange}
      >
        <MenuItem value="">{allLabel}</MenuItem>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

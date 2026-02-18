import {
  FormControl,
  FormControlProps,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
} from '@mui/material';
import { useId } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps {
  label: string;
  options: SelectOption[];
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  formControlProps?: Omit<FormControlProps, 'error' | 'fullWidth'>;
  selectProps?: Omit<SelectProps, 'label' | 'labelId'>;
}

export default function SelectInput({
  label,
  options,
  error,
  helperText,
  fullWidth,
  formControlProps,
  selectProps,
}: SelectInputProps) {
  const id = useId();
  const labelId = `${id}-label`;

  return (
    <FormControl fullWidth={fullWidth} error={error} {...formControlProps}>
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select labelId={labelId} label={label} {...selectProps}>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

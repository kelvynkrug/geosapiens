import { InputAdornment, SxProps, Theme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TextInput from '../atoms/TextInput';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  sx?: SxProps<Theme>;
}

export default function SearchField({
  value,
  onChange,
  placeholder = 'Buscar por nome ou n° de série',
  sx,
}: SearchFieldProps) {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      size="small"
      sx={{
        minWidth: { xs: '100%', sm: 320 },
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#FFFFFF',
        },
        ...sx as object,
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
          </InputAdornment>
        ),
      }}
    />
  );
}

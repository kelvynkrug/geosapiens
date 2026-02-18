import { forwardRef } from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export type DateInputProps = Omit<TextFieldProps, 'type'> & {
  max?: string;
};

const DateInput = forwardRef<HTMLDivElement, DateInputProps>(
  function DateInput({ max, InputLabelProps, inputProps, ...props }, ref) {
    return (
      <TextField
        ref={ref}
        type="date"
        InputLabelProps={{ shrink: true, ...InputLabelProps }}
        inputProps={{ max, ...inputProps }}
        {...props}
      />
    );
  },
);

export default DateInput;

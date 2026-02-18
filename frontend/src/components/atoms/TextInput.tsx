import { forwardRef } from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export type TextInputProps = TextFieldProps;

const TextInput = forwardRef<HTMLDivElement, TextInputProps>(function TextInput(props, ref) {
  return <TextField ref={ref} {...props} />;
});

export default TextInput;

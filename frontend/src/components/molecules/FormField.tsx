import { ReactNode } from 'react';
import { Grid } from '@mui/material';

interface FormFieldProps {
  children: ReactNode;
  xs?: number;
  sm?: number;
}

export default function FormField({ children, xs = 12, sm = 6 }: FormFieldProps) {
  return (
    <Grid item xs={xs} sm={sm}>
      {children}
    </Grid>
  );
}

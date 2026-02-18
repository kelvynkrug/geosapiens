import { Typography, TypographyProps } from '@mui/material';

interface PageTitleProps extends Omit<TypographyProps, 'variant'> {
  children: React.ReactNode;
}

export default function PageTitle({ children, sx, ...props }: PageTitleProps) {
  return (
    <Typography
      variant="h4"
      sx={{
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'text.primary',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  );
}

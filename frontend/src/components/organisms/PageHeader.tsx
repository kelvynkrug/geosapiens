import { Breadcrumbs, Link, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../atoms/PageTitle';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageHeader({ title, breadcrumbs }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ mb: 1 }}
        >
          {breadcrumbs.map((crumb, index) =>
            crumb.href ? (
              <Link
                key={index}
                component="button"
                underline="hover"
                color="text.secondary"
                onClick={() => navigate(crumb.href!)}
                sx={{
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                {crumb.label}
              </Link>
            ) : (
              <Typography
                key={index}
                color="text.primary"
                sx={{ fontSize: '0.85rem', fontWeight: 500 }}
              >
                {crumb.label}
              </Typography>
            ),
          )}
        </Breadcrumbs>
      )}
      <PageTitle sx={{ mb: 4 }}>{title}</PageTitle>
    </>
  );
}

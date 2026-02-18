import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import DevicesIcon from '@mui/icons-material/Devices';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #4F46E5 0%, #3730A3 50%, #312E81 100%)',
        borderBottom: 'none',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 56, sm: 64 }, px: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              cursor: 'pointer',
              transition: 'opacity 0.2s',
              '&:hover': { opacity: 0.85 },
            }}
            onClick={() => navigate('/')}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <DevicesIcon sx={{ fontSize: 20, color: '#FFFFFF' }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#FFFFFF',
                  fontSize: '1rem',
                  lineHeight: 1.2,
                  letterSpacing: '-0.01em',
                }}
              >
                GeoSapiens
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Gerenciamento de Ativos
              </Typography>
            </Box>
          </Box>
        </Toolbar>
    </AppBar>
  );
}

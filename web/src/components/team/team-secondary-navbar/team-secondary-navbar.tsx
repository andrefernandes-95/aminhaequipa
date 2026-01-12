// src/components/TeamNavbar.tsx
import { AppBar, Toolbar, Typography, Button, Box, darken, useTheme, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useMe } from '../../../hooks/useMe';
import { AppRoutes, TeamAppRoutes } from '../../../data/constants/app-routes';
import { useGetTeamBySubdomain } from '../../../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../../../utils/subdomain.utils';

export default function TeamSecondaryNavbar() {
  const { data: user } = useMe();
  const { data: team } = useGetTeamBySubdomain(getSubdomain() ?? '');

  const theme = useTheme();
  return (
    <AppBar
      position="relative"
      color="transparent"
      elevation={0}
      style={{ marginTop: theme.spacing(3) }}
    >
      <Toolbar
        style={{ minHeight: 'unset' }}
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        {/* Left: Logo */}
        <Box display="flex" alignItems="center" style={{ marginRight: 25 }}>
          <RouterLink to="/">
            {' '}
            <Box
              component="img"
              src="/scp.png"
              alt="Team Logo"
              sx={{ height: 100, width: 'auto', cursor: 'pointer', zIndex: 1111 }}
            />
          </RouterLink>
        </Box>

        <Box display="flex" gap={2} style={{ color: '#fff' }}>
          <>
            <Button
              component={RouterLink}
              to={AppRoutes.Login}
              variant="text"
              color="inherit"
              size="small"
            >
              Notícias
            </Button>
            <Button
              component={RouterLink}
              to={AppRoutes.CreateUser}
              variant="text"
              color="inherit"
              size="small"
            >
              Clube
            </Button>
          </>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

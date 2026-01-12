// src/components/TeamNavbar.tsx
import { AppBar, Toolbar, Typography, Button, Box, darken, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useMe } from '../../../hooks/useMe';
import { AppRoutes, TeamAppRoutes } from '../../../data/constants/app-routes';
import { useGetTeamBySubdomain } from '../../../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../../../utils/subdomain.utils';

export default function TeamNavbar() {
  const { data: user } = useMe();
  const { data: team } = useGetTeamBySubdomain(getSubdomain() ?? '');

  const theme = useTheme();
  return (
    <AppBar
      position="sticky"
      style={{ backgroundColor: team?.branding?.primaryColor ?? theme.palette.primary.main }}
      elevation={0}
    >
      <Toolbar
        style={{ minHeight: 'unset' }}
        sx={{ display: 'flex', justifyContent: 'space-between' }}
      >
        {/* Left: Logo */}
        <Box display="flex" alignItems="center">
          <RouterLink
            to="/"
            style={{
              background: 'white',
              color: team?.branding?.primaryColor ?? theme.palette.primary.main,
              padding: theme.spacing(0, 0.5, 0, 0.5),
              textDecoration: 'none',
              borderRadius: 2,
            }}
          >
            <Typography variant="caption" fontWeight={900}>
              {team?.name.toLowerCase()}
            </Typography>
          </RouterLink>
        </Box>

        {/* Right: Links */}
        <Box display="flex" gap={2}>
          {!user ? (
            <>
              <Button
                component={RouterLink}
                to={AppRoutes.Login}
                variant="text"
                color="inherit"
                size="small"
              >
                Login
              </Button>
              <Button
                component={RouterLink}
                to={AppRoutes.CreateUser}
                variant="text"
                color="inherit"
                size="small"
              >
                Registar
              </Button>
            </>
          ) : (
            <Button
              component={RouterLink}
              to={TeamAppRoutes.Dashboard}
              variant="text"
              color="inherit"
            >
              Backoffice
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

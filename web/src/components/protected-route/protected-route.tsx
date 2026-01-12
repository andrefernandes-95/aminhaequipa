import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '../../hooks/useMe';
import { AppRoutes } from '../../data/constants/app-routes';
import { Box, CircularProgress } from '@mui/material';

export default function ProtectedRoute() {
  const { data: user, isLoading } = useMe();
  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to={AppRoutes.Login} replace />;
  }

  return <Outlet />;
}

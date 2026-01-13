import { Outlet, redirect } from 'react-router-dom';
import { Box } from '@mui/material';
import TeamNavbar from '../team/team-navbar/team-navbar';
import BackofficeSidebar from '../backoffice-sidebar/backoffice-sidebar';
import { useCanAccessTeamBackoffice } from '../../hooks/useCanAccessTeamBackoffice';
import { getSubdomain } from '../../utils/subdomain.utils';
import { useMe } from '../../hooks/useMe';
import { AppRoutes } from '../../data/constants/app-routes';

export default function TeamDashboard() {
  return (
    <>
      <TeamNavbar />

      <Box display="flex">
        <BackofficeSidebar />
        <Box flex={1} p={3}>
          <Outlet /> {/* renders the selected dashboard page */}
        </Box>
      </Box>
    </>
  );
}

import { Outlet, Link } from 'react-router-dom';
import { Box, List, ListItemButton, ListItemText } from '@mui/material';
import TeamNavbar from '../team/team-navbar/team-navbar';
import { TeamAppRoutes } from '../../data/constants/app-routes';

export default function TeamDashboard() {
  return (
    <>
      <TeamNavbar />

      <Box display="flex">
        <Box width={240}>
          <List>
            <ListItemButton
              component={Link}
              to={`/${TeamAppRoutes.Dashboard.replace('/', '')}/${TeamAppRoutes.CustomizeTeam.replace('/', '')}`}
            >
              <ListItemText primary="Customizar Equipa" />
            </ListItemButton>
            <ListItemButton component={Link} to="manage-news">
              <ListItemText primary="Manage News" />
            </ListItemButton>
            <ListItemButton component={Link} to="shop">
              <ListItemText primary="Shop" />
            </ListItemButton>
          </List>
        </Box>
        <Box flex={1} p={3}>
          <Outlet /> {/* renders the selected dashboard page */}
        </Box>
      </Box>
    </>
  );
}

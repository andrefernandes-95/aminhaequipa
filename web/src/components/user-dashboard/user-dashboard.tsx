import { useState } from 'react';
import { useNavigate, Link as RouterLink, Outlet } from 'react-router-dom';
import {
  Box,
  Typography,
  Toolbar,
  Drawer,
  List,
  ListItemText,
  ListItemButton,
} from '@mui/material';
import { AppRoutes } from '../../data/constants/app-routes';
import { useLogout } from '../../hooks/useLogout';
import { useMe } from '../../hooks/useMe';

export default function UserDashboard() {
  const navigate = useNavigate();
  const logoutMutation = useLogout();

  const me = useMe();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        navigate(AppRoutes.Home);
      },
    });
  };

  const drawerWidth = 240;

  const menuItems = [
    { text: 'Criar equipa', to: AppRoutes.CreateTeam },
    { text: 'Edit Profile', to: '/dashboard/edit-profile' },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar>
          <Typography variant="h6">Dashboard</Typography>
          <Typography variant="body1">{me?.data?.username}</Typography>
        </Toolbar>
        <List>
          {menuItems.map((item) => (
            <ListItemButton key={item.text} component={RouterLink} to={item.to}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
          <ListItemButton onClick={handleLogout}>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </List>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Outlet /> {/* nested routes */}
      </Box>
    </Box>
  );
}

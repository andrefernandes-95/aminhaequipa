// src/components/TeamHeader.tsx
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { AppRoutes } from '../../data/constants/app-routes';

interface Props {
  teamSubdomain: string;
}

export default function TeamHeader({ teamSubdomain }: Props) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {teamSubdomain.toUpperCase()}
        </Typography>
        <Button color="inherit" component={Link} to="/dashboard">
          Dashboard
        </Button>
        <Button color="inherit" component={Link} to={AppRoutes.Home}>
          Início
        </Button>
      </Toolbar>
    </AppBar>
  );
}

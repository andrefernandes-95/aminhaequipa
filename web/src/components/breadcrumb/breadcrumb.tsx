import { Breadcrumbs, Typography } from '@mui/material';
import { AppRoutes } from '../../data/constants/app-routes';
import { Link } from 'react-router-dom';

interface Props {
  crumbs: {
    to?: string;
    name: string;
  }[];
}

export default function Breadcrumb({ crumbs }: Props) {
  return (
    <Breadcrumbs aria-label="breadcrumb">
      {crumbs.map((path) => {
        if (path.to) {
          return (
            <Link to={path.to}>
              <Typography>{path.name}</Typography>
            </Link>
          );
        }

        return <Typography>{path.name}</Typography>;
      })}
    </Breadcrumbs>
  );
}

import { Box, Collapse, List, ListItemButton, ListItemText } from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { TeamAppRoutes } from '../../data/constants/app-routes';

export interface BackofficeSidebarItem {
  label: string;
  to?: string;
  children?: BackofficeSidebarItem[];
}

export const backofficeSideBarItems: BackofficeSidebarItem[] = [
  {
    label: 'Equipa',
    children: [
      {
        label: 'Customizar aparência',
        to: `/${TeamAppRoutes.Dashboard.replace('/', '')}/${TeamAppRoutes.CustomizeTeam.replace('/', '')}`,
      },
    ],
  },
  {
    label: 'Conteúdo',
    children: [
      {
        label: 'Notícias',
        to: `/${TeamAppRoutes.Dashboard.replace('/', '')}/${TeamAppRoutes.Posts.replace('/', '')}`,
      },
      {
        label: 'Categorias de Notícias',
        to: `/${TeamAppRoutes.Dashboard.replace('/', '')}/${TeamAppRoutes.PostCategories.replace('/', '')}`,
      },
    ],
  },
];

export default function BackofficeSidebar() {
  return (
    <Box width={260} borderRight="1px solid #eee">
      <List>
        {backofficeSideBarItems.map((item) => (
          <BackofficeSidebarItemNode key={item.label} item={item} />
        ))}
      </List>
    </Box>
  );
}

export function BackofficeSidebarItemNode({ item }: { item: BackofficeSidebarItem }) {
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const isActive = item.to && location.pathname.includes(item.to);

  // Item has children -> collapsible
  if (item.children?.length) {
    return (
      <>
        <ListItemButton onClick={() => setOpen(!open)}>
          <ListItemText primary={item.label} />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {item.children.map((child) => (
              <ListItemButton
                key={child.label}
                component={Link}
                to={child.to!}
                sx={{ pl: 4 }}
                selected={location.pathname.includes(child.to!)}
              >
                <ListItemText primary={child.label} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </>
    );
  }

  // Single item without children
  return (
    <ListItemButton component={Link} to={item.to!} selected={!!isActive}>
      <ListItemText primary={item.label} />
    </ListItemButton>
  );
}

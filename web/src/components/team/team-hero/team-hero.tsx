// src/components/TeamHero.tsx
import { Box, Typography, Button } from '@mui/material';
import TeamSecondaryNavbar from '../team-secondary-navbar/team-secondary-navbar';
import { useGetTeamBySubdomain } from '../../../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../../../utils/subdomain.utils';

interface TeamHeroProps {}

export default function TeamHero({}: TeamHeroProps) {
  const { data: team } = useGetTeamBySubdomain(getSubdomain() ?? '');
  const image = team?.branding?.heroImageUrl ?? `/cta.jpg`;

  return (
    <>
      <Box
        position="relative"
        width="100%"
        height={{ xs: '75vh' }}
        display="flex"
        justifyContent="flex-start"
        flexDirection="column"
        sx={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)', // fade left → right
          },
        }}
      >
        <TeamSecondaryNavbar />

        <Box position="relative" zIndex={1} px={{ xs: 4, marginTop: 100 }}>
          <Typography
            variant="h3"
            component="h1"
            color="common.white"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: '3rem', md: '3rem' } }}
          >
            {team?.branding?.heroTitle}
          </Typography>
          <Typography
            variant="h5"
            color="grey.100"
            gutterBottom
            sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' } }}
          >
            {team?.branding?.heroSubtitle}
          </Typography>
        </Box>
      </Box>
    </>
  );
}

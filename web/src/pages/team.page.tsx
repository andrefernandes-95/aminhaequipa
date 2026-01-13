import { Navigate } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useGetTeamBySubdomain } from '../hooks/useGetTeamBySubdomain';
import { AppRoutes } from '../data/constants/app-routes';
import TeamHero from '../components/team/team-hero/team-hero';
import TeamNavbar from '../components/team/team-navbar/team-navbar';
import TeamSecondaryNavbar from '../components/team/team-secondary-navbar/team-secondary-navbar';
import LatestNews from '../components/latest-news/latest-news';
import LatestNewsContainer from '../components/latest-news-container/latest-news-container';

interface Props {
  teamSubdomain: string;
}

export default function TeamPage({ teamSubdomain }: Props) {
  const { data, isLoading, isError } = useGetTeamBySubdomain(teamSubdomain);

  // 🔄 Loading state
  if (isLoading) {
    return (
      <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // ❌ Team not found or error → go home
  if (isError || !data) {
    return <Navigate to={AppRoutes.Home} replace />;
  }

  // ✅ Team found
  return (
    <Box>
      <TeamNavbar />
      <TeamHero />
      <LatestNewsContainer />
    </Box>
  );
}

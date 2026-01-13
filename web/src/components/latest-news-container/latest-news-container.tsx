import { Box, Container, Typography } from '@mui/material';
import LatestNews from '../latest-news/latest-news';
import { postsHooks } from '../../data/api/posts.api';

export default function LatestNewsSection() {
  const { data: posts, isLoading } = postsHooks.useList();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={8}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <Box display="flex" justifyContent="center" mt={8}>
        <Typography>Sem notícias disponíveis.</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
      {/* Section Title */}
      <Typography variant="h4" component="h2" align="center" sx={{ fontWeight: 'bold' }}>
        Últimas Notícias
      </Typography>

      {/* Center the content */}
      <Box
        display="flex"
        justifyContent="center"
        sx={{
          px: { xs: 2, sm: 4, md: 0 },
        }}
      >
        <LatestNews items={posts} />
      </Box>
    </Container>
  );
}

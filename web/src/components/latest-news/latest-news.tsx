import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Skeleton,
} from '@mui/material';
import type { Post } from '../../data/api/posts.api';

interface Props {
  items?: Post[];
  isLoading?: boolean;
}

export default function LatestNews({ items = [], isLoading = false }: Props) {
  // Sort items by date descending
  const sorted = [...items].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  // Skeleton arrays
  const featuredSorted = sorted.slice(0, 2);
  const featured = Array.from({ length: 2 }).map(
    (emptyItem, idx) => featuredSorted?.[idx] ?? emptyItem,
  );

  const featuredOther = sorted.slice(2, 6);
  const othersSkeletons = Array.from({ length: 4 }).map(
    (emptyItem, idx) => featuredOther?.[idx] ?? emptyItem,
  );

  return (
    <Box sx={{ mt: 4 }}>
      {/* Top 2 featured */}
      <Grid container spacing={2} flexDirection="row">
        {featured.map((item, i) => (
          <Grid key={(item as Post)?.id ?? i} flexGrow={1}>
            <Card>
              <CardActionArea href={`/posts/${(item as Post)?.id}`}>
                {(item as Post)?.coverImage ? (
                  <CardMedia
                    component="img"
                    height={240}
                    image={(item as Post)?.coverImage}
                    alt={(item as Post)?.title}
                  />
                ) : (
                  <Skeleton variant="rectangular" height={240} />
                )}
                <CardContent>
                  <Typography variant="h5">{(item as Post)?.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {(item as Post)?.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Smaller cards grid */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {othersSkeletons.map((item, i) => (
          <Grid key={(item as Post)?.id ?? i}>
            <Card>
              <CardActionArea
                href={(item as Post) ? `/posts/${(item as Post)?.id}` : (null as any)}
              >
                {(item as Post)?.coverImage ? (
                  <CardMedia
                    component="img"
                    height={160}
                    width={260}
                    image={(item as Post)?.coverImage}
                    alt={(item as Post)?.title}
                  />
                ) : (
                  <Skeleton variant="rectangular" height={160} width={260} />
                )}
                <CardContent>
                  <Typography variant="subtitle1">{(item as Post)?.title}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

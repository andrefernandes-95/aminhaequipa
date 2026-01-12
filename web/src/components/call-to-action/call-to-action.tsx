// src/components/CallToAction.tsx
import { Box, Button, Container, Typography, Paper } from '@mui/material';
import type React from 'react';

interface Props {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function CallToAction({ title, description, children }: Props) {
  return (
    <Box
      component="section"
      bgcolor="background.default"
      py={{ xs: 6, lg: 12 }}
      display="flex"
      justifyContent="center"
      width="100%"
    >
      <Container maxWidth="lg">
        <Paper
          sx={{
            display: { lg: 'flex' },
            overflow: 'hidden',
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          {/* Image side */}
          <Box
            sx={{
              flex: 1,
              height: { xs: 240, lg: 'auto' },
              overflow: 'hidden',
            }}
          >
            <img
              src="/cta.jpg"
              alt="Call to action"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'right',
              }}
            />
          </Box>

          {/* Text content side */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 3, lg: 6 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h4" component="h2" gutterBottom>
              {title}
            </Typography>

            <Typography variant="body1" color="text.secondary" mb={4}>
              {description}
            </Typography>

            <Box>{children}</Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

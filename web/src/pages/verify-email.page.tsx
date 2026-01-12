// src/pages/VerifyEmailPage.tsx
import { useEffect } from 'react';
import { useSearchParams, Link as RouterLink } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { ApiRoutes } from '../data/constants/api-routes';
import { api } from '../data/api';
import { Box, Paper, Typography, Alert, Button, CircularProgress } from '@mui/material';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const verifyMutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await api.get(ApiRoutes.VERIFY_EMAIL, {
        params: { token },
      });
      return response.data;
    },
  });

  useEffect(() => {
    if (token) {
      verifyMutation.mutate(token);
    }
  }, [token]);

  if (!token) {
    return (
      <PageWrapper>
        <ErrorCard message="Token de verificação inválido." />
      </PageWrapper>
    );
  }

  if (verifyMutation.isPending) {
    return (
      <PageWrapper>
        <LoadingCard />
      </PageWrapper>
    );
  }

  if (verifyMutation.isError) {
    return (
      <PageWrapper>
        <ErrorCard message="O link de verificação é inválido ou expirou." />
      </PageWrapper>
    );
  }

  if (verifyMutation.isSuccess) {
    return (
      <PageWrapper>
        <SuccessCard />
      </PageWrapper>
    );
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/*                                   UI PARTS                                 */
/* -------------------------------------------------------------------------- */

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgcolor="grey.50"
      p={2}
    >
      {children}
    </Box>
  );
}

function LoadingCard() {
  return (
    <Paper elevation={3} sx={{ p: 6, maxWidth: 400, width: '100%', textAlign: 'center' }}>
      <Typography variant="h6" mb={2}>
        A verificar o email…
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Por favor aguarda alguns segundos.
      </Typography>
      <Box mt={2}>
        <CircularProgress />
      </Box>
    </Paper>
  );
}

function SuccessCard() {
  return (
    <Paper elevation={3} sx={{ p: 6, maxWidth: 400, width: '100%', textAlign: 'center' }}>
      <Typography variant="h5" color="success.main" mb={2}>
        Email verificado com sucesso 🎉
      </Typography>
      <Typography variant="body1" mb={4}>
        A tua conta está agora ativa. Já podes iniciar sessão.
      </Typography>
      <Button component={RouterLink} to="/login" variant="contained" color="primary">
        Ir para Login
      </Button>
    </Paper>
  );
}

function ErrorCard({ message }: { message: string }) {
  return (
    <Paper elevation={3} sx={{ p: 6, maxWidth: 400, width: '100%', textAlign: 'center' }}>
      <Typography variant="h6" color="error.main" mb={2}>
        Erro na verificação
      </Typography>
      <Typography variant="body1" mb={4}>
        {message}
      </Typography>
      <Button component={RouterLink} to="/" variant="outlined" color="primary">
        Voltar à página inicial
      </Button>
    </Paper>
  );
}

// src/pages/LoginPage.tsx
import { useState } from 'react';
import { useLogin } from '../hooks/useLogin';
import { Box, Button, Container, TextField, Typography, Alert, Paper } from '@mui/material';
import { AppRoutes } from '../data/constants/app-routes';
import Breadcrumb from '../components/breadcrumb/breadcrumb';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        flexDirection="column"
        minHeight="100vh"
        alignItems="flex-start"
        justifyContent="center"
        gap={2}
      >
        <Breadcrumb
          crumbs={[
            {
              name: 'Início',
              to: AppRoutes.Home,
            },
            {
              name: 'Iniciar Sessão',
            },
          ]}
        />

        <Paper elevation={3} sx={{ p: 6, width: '100%' }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            Iniciar sessão
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3 }}
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? 'Logging in...' : 'Login'}
            </Button>

            {loginMutation.isError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                Um erro ocorreu. Por favor, verifica os dados de início de sessão
              </Alert>
            )}
          </form>
        </Paper>
      </Box>
    </Container>
  );
}

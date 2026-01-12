// src/pages/CreateUserPage.tsx
import { useState } from 'react';
import useCreateUser, { type CreateUserInput } from '../hooks/useCreateUser';
import { Box, Button, Container, TextField, Typography, Alert, Paper } from '@mui/material';
import Breadcrumb from '../components/breadcrumb/breadcrumb';
import { AppRoutes } from '../data/constants/app-routes';

export default function CreateUserPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const mutation = useCreateUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    const data: CreateUserInput = { username, email, password };

    mutation.mutate(data, {
      onSuccess: (user) => {
        alert(`User ${user.username} created successfully!`);
        setUsername('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      },
      onError: (error: any) => {
        setErrorMessage(error.message || 'Something went wrong');
      },
    });
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        minHeight="100vh"
        alignItems="flex-start"
        justifyContent="center"
        flexDirection="column"
        gap={2}
      >
        <Breadcrumb
          crumbs={[
            {
              name: 'Início',
              to: AppRoutes.Home,
            },
            {
              name: 'Criar Conta',
            },
          ]}
        />

        <Paper elevation={3} sx={{ p: 6, width: '100%' }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            Criar conta
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nome de Utilizador"
              value={name}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
            />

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

            <TextField
              fullWidth
              label="Confirmar Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              margin="normal"
              required
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3 }}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Criando...' : 'Criar utilizador'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}

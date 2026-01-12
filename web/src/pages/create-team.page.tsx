// src/pages/CreateTeamPage.tsx
import { useState } from 'react';
import useCreateUser from '../hooks/useCreateUser';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Alert,
  Paper,
  InputAdornment,
} from '@mui/material';
import useCreateTeam from '../hooks/useCreateTeam';

const SUBDOMAIN_REGEX = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

export default function CreateTeamPage() {
  const [teamName, setTeamName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [subdomainError, setSubdomainError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const mutation = useCreateTeam();

  const handleSubdomainChange = (value: string) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setSubdomain(sanitized);

    if (!SUBDOMAIN_REGEX.test(sanitized)) {
      setSubdomainError('Use apenas letras minúsculas, números e hífen (-)');
    } else {
      setSubdomainError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!SUBDOMAIN_REGEX.test(subdomain)) {
      setSubdomainError('Subdomínio inválido');
      return;
    }

    mutation.mutate(
      { name: teamName, subdomain },
      {
        onSuccess: () => {
          setTeamName('');
          setSubdomain('');
        },
        onError: (error: any) => {
          setErrorMessage(error.message || 'Something went wrong');
        },
      },
    );
  };

  return (
    <Container maxWidth="sm">
      <Box display="flex" justifyContent="center">
        <Paper elevation={3} sx={{ p: 6, width: '100%' }}>
          <Typography variant="h4" align="center" gutterBottom>
            Criar equipa
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nome da equipa"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Subdomínio"
              value={subdomain}
              onChange={(e) => handleSubdomainChange(e.target.value)}
              margin="normal"
              required
              error={!!subdomainError}
              helperText={subdomainError || 'Ex: minha-equipa'}
              InputProps={{
                endAdornment: <InputAdornment position="end">.minhaequipa.pt</InputAdornment>,
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 4 }}
              disabled={mutation.isPending || !!subdomainError}
            >
              {mutation.isPending ? 'Criando...' : 'Criar equipa'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}

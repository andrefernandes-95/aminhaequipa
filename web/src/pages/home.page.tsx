import { Box, Button } from '@mui/material';
import CallToAction from '../components/call-to-action/call-to-action';
import { AppRoutes } from '../data/constants/app-routes';

export default function HomePage() {
  return (
    <CallToAction
      title="Cria o site da tua equipa em minutos!"
      description="Dá vida à tua equipa online: site oficial, notícias, loja de fãs e tudo para manter adeptos e jogadores sempre conectados."
    >
      <Box gap={1} flexDirection="row" display="flex">
        <Button
          href={AppRoutes.CreateUser}
          variant="contained"
          color="primary"
          size="large"
          sx={{ alignSelf: 'flex-start' }}
        >
          Começar grátis
        </Button>

        <Button
          href={AppRoutes.Login}
          variant="outlined"
          color="primary"
          size="large"
          sx={{ alignSelf: 'flex-start' }}
        >
          Iniciar sessão
        </Button>
      </Box>
    </CallToAction>
  );
}

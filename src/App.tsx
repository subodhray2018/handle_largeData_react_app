import { Box } from '@mui/material';
import type { Organisation } from './domain/organisation';
import { AppHeader } from './layout/AppHeader';
import { AppFooter } from './layout/AppFooter';
import { OrganisationsScreen } from './features/organisations/OrganisationsScreen';

export function App({ organisations }: { organisations: Organisation[] }) {
  return (
    <Box sx={{ height: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppHeader total={organisations.length} />
      <Box
        component="main"
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: { xs: 'auto', md: 'hidden' },
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          maxWidth: 1440,
          mx: 'auto',
          boxSizing: 'border-box',
          p: { xs: 1.5, sm: 3 },
        }}
      >
        <OrganisationsScreen organisations={organisations} />
      </Box>
      <AppFooter total={organisations.length} />
    </Box>
  );
}

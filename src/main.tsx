import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ColorModeProvider } from './theme/ColorModeProvider';
import { generateOrgs } from './data/generateOrgs';

// Stand-in for a network call. Generated once, outside React.
const ORGANISATIONS = generateOrgs(50_000);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ColorModeProvider>
      <App organisations={ORGANISATIONS} />
    </ColorModeProvider>
  </StrictMode>,
);

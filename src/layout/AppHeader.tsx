import { AppBar, Box, IconButton, SvgIcon, Toolbar, Tooltip, Typography } from '@mui/material';
import { useColorMode } from '../theme/ColorModeProvider';

const iconProps = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function SunIcon() {
  return (
    <SvgIcon fontSize="small" {...iconProps}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1.5v2M12 20.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1.5 12h2M20.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </SvgIcon>
  );
}

function MoonIcon() {
  return (
    <SvgIcon fontSize="small" {...iconProps}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </SvgIcon>
  );
}

export function AppHeader({ total }: { total: number }) {
  const { mode, toggle } = useColorMode();
  const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
      <Toolbar sx={{ gap: 1.5, minHeight: { xs: 56, sm: 64 } }}>
        <Box
          aria-hidden
          sx={{ width: 34, height: 34, borderRadius: 1.5, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <rect x="2" y="3" width="14" height="2.6" rx="1.3" />
            <rect x="2" y="7.7" width="10" height="2.6" rx="1.3" />
            <rect x="2" y="12.4" width="12" height="2.6" rx="1.3" />
          </svg>
        </Box>
        <Typography component="h1" variant="h6" sx={{ flex: 1 }} noWrap>
          Organisation Registry
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, fontVariantNumeric: 'tabular-nums' }}>
          {total.toLocaleString('en-US')} organisations
        </Typography>
        <Tooltip title={label}>
          <IconButton onClick={toggle} aria-label={label} sx={{ border: 1, borderColor: 'divider' }}>
            {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}

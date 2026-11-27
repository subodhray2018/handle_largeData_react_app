import { Box, Typography } from '@mui/material';

export function AppFooter({ total }: { total: number }) {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        px: { xs: 2, sm: 3 },
        py: 1.5,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        gap: 0.5,
      }}
    >
      <Typography variant="caption" color="text.secondary">
        © {new Date().getFullYear()} Organisation Registry
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Only the rows on screen are drawn, so all {total.toLocaleString('en-US')} stay smooth to scroll.
      </Typography>
    </Box>
  );
}

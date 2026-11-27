import { Avatar, Box, Button, Chip, Divider, Paper, Stack, SvgIcon, Typography } from '@mui/material';
import { STATUS_META, type Organisation } from '../../domain/organisation';

/**
 * Presentational card for one organisation.
 *
 * Inputs : organisation (null = nothing selected, shows an empty state)
 * Outputs: onClear() when the user presses "Clear" (button only shown if provided)
 *
 * No store, no routing, no data fetching: any screen can drop it in.
 */
export interface OrganisationDetailsCardProps {
  organisation: Organisation | null;
  onClear?: () => void;
}

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function EmptyState() {
  return (
    <Box sx={{ flex: 1, display: 'grid', placeItems: 'center', p: 3, textAlign: 'center' }}>
      <Box>
        <Box
          sx={{
            width: 64,
            height: 64,
            mx: 'auto',
            mb: 2,
            borderRadius: '50%',
            border: '2px dashed',
            borderColor: 'divider',
            color: 'text.secondary',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <SvgIcon fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 3l6.5 16 2.3-6.7L20.5 10 5 3z" />
            <path d="M14 14l5 5" />
          </SvgIcon>
        </Box>
        <Typography fontWeight={700}>No organisation selected</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Click a row in the list to see its details here.
        </Typography>
      </Box>
    </Box>
  );
}

function Details({ organisation }: { organisation: Organisation }) {
  const status = STATUS_META[organisation.status];
  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, overflow: 'auto' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          sx={{
            width: 56,
            height: 56,
            fontWeight: 800,
            bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(139,149,255,0.18)' : 'rgba(58,69,214,0.1)'),
            color: 'primary.main',
          }}
        >
          {initials(organisation.name)}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h5" component="h3" sx={{ wordBreak: 'break-word' }}>
            {organisation.name}
          </Typography>
          <Chip size="small" variant="outlined" color={status.color} label={status.label} sx={{ mt: 0.75 }} />
        </Box>
      </Stack>

      <Stack divider={<Divider />} sx={{ mt: 3 }}>
        <Row label="Members">
          <Typography variant="h6" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {organisation.memberCount.toLocaleString('en-US')}
          </Typography>
        </Row>
        <Row label="Status">
          <Typography fontWeight={600}>{status.label}</Typography>
        </Row>
        <Row label="Owner">
          <Typography fontWeight={600} sx={{ textTransform: 'capitalize' }}>
            {organisation.owner}
          </Typography>
        </Row>
        <Row label="Created">
          <Typography>{dateFormat.format(organisation.createdAt)}</Typography>
        </Row>
        <Row label="Organisation ID">
          <Typography sx={{ fontFamily: 'monospace' }}>{organisation.id}</Typography>
        </Row>
      </Stack>
    </Box>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 1.75 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export function OrganisationDetailsCard({ organisation, onClear }: OrganisationDetailsCardProps) {
  return (
    <Paper variant="outlined" sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 3 }}>
      <Box sx={{ px: { xs: 2, sm: 3 }, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 72, boxSizing: 'border-box' }}>
        <Typography variant="h6" component="h2">
          Selected organisation
        </Typography>
        {organisation && onClear && (
          <Button size="small" onClick={onClear}>
            Clear
          </Button>
        )}
      </Box>
      <Divider />
      {organisation ? <Details organisation={organisation} /> : <EmptyState />}
    </Paper>
  );
}

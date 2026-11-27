import { useMemo, useState } from 'react';
import { Box, InputAdornment, Paper, TextField, Typography } from '@mui/material';
import type { Organisation } from '../../domain/organisation';
import { OrganisationList } from './OrganisationList';
import { SelectedOrganisationPanel } from './SelectedOrganisationPanel';
import { SelectionStoreContext, createSelectionStore } from '../../state/selectionStore';

/**
 * Two equal cards: the list on the left, the selected organisation on the right
 * (stacked on small screens). Owns the search text and the selection store.
 */
export function OrganisationsScreen({ organisations }: { organisations: Organisation[] }) {
  const [store] = useState(() => createSelectionStore());
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(organisations.length);
  const byId = useMemo(() => new Map(organisations.map((o) => [o.id, o])), [organisations]);

  return (
    <SelectionStoreContext.Provider value={store}>
      <Box
        sx={{
          flex: { xs: 'none', md: 1 },
          minHeight: 0,
          display: 'grid',
          gap: { xs: 2, md: 3 },
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
          gridTemplateRows: { xs: 'auto', md: 'minmax(0, 1fr)' },
        }}
      >
        {/* Card 1: list */}
        <Paper
          variant="outlined"
          sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0, overflow: 'hidden', borderRadius: 3, height: { xs: '70dvh', md: 'auto' } }}
        >
          <Box sx={{ px: { xs: 2, sm: 3 }, py: 2, display: 'flex', flexDirection: 'column', gap: 1.5, minHeight: 72, boxSizing: 'border-box' }}>
            <Typography variant="h6" component="h2">
              Organisations
            </Typography>
            <TextField
              size="small"
              fullWidth
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name"
              slotProps={{
                htmlInput: { 'aria-label': 'Search organisations by name' },
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <Typography variant="caption" color="text.secondary" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                        {count.toLocaleString('en-US')} of {organisations.length.toLocaleString('en-US')}
                      </Typography>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>
          <OrganisationList organisations={organisations} query={query} onResultCount={setCount} />
        </Paper>

        {/* Card 2: selected organisation (empty until a row is chosen) */}
        <SelectedOrganisationPanel byId={byId} />
      </Box>
    </SelectionStoreContext.Provider>
  );
}

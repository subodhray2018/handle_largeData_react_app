import { memo, useCallback, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { OrganisationDetailsCard } from '../../components/OrganisationDetailsCard';
import type { Organisation } from '../../domain/organisation';
import { useSelectedId, useSelectionStore } from '../../state/selectionStore';

const STACKED_LAYOUT = '(max-width:899.95px)'; // below MUI's md breakpoint the cards stack

/**
 * Connects the pure details card to the selection store. It is the only
 * component (besides the rows) that re-renders when the selection changes.
 */
export const SelectedOrganisationPanel = memo(function SelectedOrganisationPanel({
  byId,
}: {
  byId: ReadonlyMap<number, Organisation>;
}) {
  const id = useSelectedId();
  const store = useSelectionStore();
  const ref = useRef<HTMLDivElement>(null);

  // On phones the card sits below the list: bring it into view after a tap.
  useEffect(() => {
    if (id && window.matchMedia(STACKED_LAYOUT).matches) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [id]);

  const handleClear = useCallback(() => store.set(null), [store]);
  const organisation = id ? byId.get(id) ?? null : null;

  return (
    <Box ref={ref} sx={{ display: 'flex', minHeight: { xs: 280, md: 0 } }}>
      <OrganisationDetailsCard organisation={organisation} onClear={handleClear} />
    </Box>
  );
});

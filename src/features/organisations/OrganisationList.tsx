import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { FixedSizeList, type ListChildComponentProps } from 'react-window';
import { ORGANISATION_ROW_GRID_SX, ORGANISATION_ROW_HEIGHT, OrganisationRow } from '../../components/OrganisationRow';
import type { Organisation } from '../../domain/organisation';
import { useElementSize } from '../../hooks/useElementSize';
import { useIsSelected, useSelectionStore } from '../../state/selectionStore';

/** Glue between the store and the pure row: the only place that knows both. */
const ConnectedRow = memo(function ConnectedRow({ organisation }: { organisation: Organisation }) {
  const selected = useIsSelected(organisation.id);
  const store = useSelectionStore();
  const handleSelect = useCallback((o: Organisation) => store.set(o.id), [store]);
  return <OrganisationRow organisation={organisation} selected={selected} onSelect={handleSelect} />;
});

/** react-window cell: applies positioning, delegates everything else. */
const Cell = memo(function Cell({ index, style, data }: ListChildComponentProps<Organisation[]>) {
  return (
    <div style={style}>
      <ConnectedRow organisation={data[index]} />
    </div>
  );
});

const itemKey = (index: number, data: Organisation[]) => data[index].id;

interface Props {
  organisations: Organisation[];
  /** Raw (urgent) search text. Filtering runs on a deferred copy. */
  query: string;
  onResultCount?: (count: number) => void;
}

export const OrganisationList = memo(function OrganisationList({ organisations, query, onResultCount }: Props) {
  // Lowercased names computed once per dataset, not per keystroke per row.
  const searchKeys = useMemo(() => organisations.map((o) => o.name.toLowerCase()), [organisations]);

  // The input updates immediately; the 50k-item filter + list render is
  // low-priority and interruptible, so typing never waits on it.
  const deferredQuery = useDeferredValue(query);
  const isStale = deferredQuery !== query;

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return organisations;
    const out: Organisation[] = [];
    for (let i = 0; i < organisations.length; i++) {
      if (searchKeys[i].includes(q)) out.push(organisations[i]);
    }
    return out;
  }, [organisations, searchKeys, deferredQuery]);

  useEffect(() => onResultCount?.(filtered.length), [filtered.length, onResultCount]);

  const listRef = useRef<FixedSizeList<Organisation[]>>(null);
  const [containerRef, { width, height }] = useElementSize<HTMLDivElement>();

  // Back to the top only when the query actually changes.
  const prevQuery = useRef(deferredQuery);
  useEffect(() => {
    if (prevQuery.current !== deferredQuery) {
      prevQuery.current = deferredQuery;
      listRef.current?.scrollTo(0);
    }
  }, [deferredQuery]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <Box sx={{ ...ORGANISATION_ROW_GRID_SX, py: 1, bgcolor: 'action.hover', borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="caption" fontWeight={700} color="text.secondary">
          Name
        </Typography>
        <Typography variant="caption" fontWeight={700} color="text.secondary">
          Status
        </Typography>
        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textAlign: 'right' }}>
          Members
        </Typography>
      </Box>
      <Box ref={containerRef} sx={{ flex: 1, minHeight: 0, opacity: isStale ? 0.6 : 1, transition: 'opacity 120ms' }}>
        {filtered.length === 0 ? (
          <Typography color="text.secondary" sx={{ p: 3 }}>
            No organisations match “{deferredQuery}”.
          </Typography>
        ) : (
          width > 0 && (
            <FixedSizeList
              ref={listRef}
              width={width}
              height={height}
              itemCount={filtered.length}
              itemSize={ORGANISATION_ROW_HEIGHT}
              itemData={filtered}
              itemKey={itemKey}
              overscanCount={8}
            >
              {Cell}
            </FixedSizeList>
          )
        )}
      </Box>
    </Box>
  );
});

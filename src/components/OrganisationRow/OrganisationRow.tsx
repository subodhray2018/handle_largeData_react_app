import { memo } from 'react';
import { Box, Chip, ListItemButton, Typography } from '@mui/material';
import { STATUS_META, type Organisation } from '../../domain/organisation';

/**
 * Presentational row. Knows nothing about lists, virtualization, search or
 * where "selected" comes from.
 *
 * Inputs : organisation (data), selected (state owned by the parent)
 * Outputs: onSelect(organisation) when the user activates the row
 *
 * Memoized: it re-renders only when one of those props changes. Parents should
 * pass a stable `onSelect` (useCallback or a store method) to keep that true.
 */
export interface OrganisationRowProps {
  organisation: Organisation;
  selected: boolean;
  onSelect: (organisation: Organisation) => void;
}

/** Fixed height lets list containers virtualize without measuring. */
export const ORGANISATION_ROW_HEIGHT = 56;

/**
 * Shared grid layout (name | status | members). Exported so a header row can
 * use the exact same columns. Equal column gap, narrower columns on mobile.
 */
export const ORGANISATION_ROW_GRID_SX = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr) 88px 64px', sm: 'minmax(0, 1fr) 120px 100px' },
  columnGap: { xs: 1.5, sm: 2 },
  alignItems: 'center',
  px: { xs: 1.5, sm: 2 },
} as const;

// Created once; constructing Intl.NumberFormat per render is expensive.
const numberFormat = new Intl.NumberFormat('en-US');

function OrganisationRowImpl({ organisation, selected, onSelect }: OrganisationRowProps) {
  const status = STATUS_META[organisation.status];
  return (
    <ListItemButton
      selected={selected}
      aria-current={selected || undefined}
      onClick={() => onSelect(organisation)}
      sx={{
        ...ORGANISATION_ROW_GRID_SX,
        height: ORGANISATION_ROW_HEIGHT,
        borderBottom: 1,
        borderColor: 'divider',
        // accent bar on the selected row
        '&.Mui-selected::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          bgcolor: 'primary.main',
        },
      }}
    >
      <Typography noWrap sx={{ fontWeight: selected ? 700 : 500 }}>
        {organisation.name}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Chip
          size="small"
          variant="outlined"
          color={status.color}
          label={status.label}
          sx={{ width: '100%', maxWidth: 88, fontWeight: 600 }}
        />
      </Box>
      <Typography variant="body2" sx={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
        {numberFormat.format(organisation.memberCount)}
      </Typography>
    </ListItemButton>
  );
}

export const OrganisationRow = memo(OrganisationRowImpl);

# Organisation Registry (React + MUI)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Layout
Header (logo, count, light/dark toggle) -> two equal cards -> footer.
Left card: searchable list of 50,000 organisations. Right card: the selected organisation
(empty state until a row is clicked). Below 900px the cards stack and the details card scrolls into view on tap.
Light/dark mode follows the system by default, can be toggled in the header and is remembered.

## Handling 50,000 rows
| Problem | Fix |
| --- | --- |
| 50,000 rows = hundreds of thousands of DOM nodes | Virtualization (`react-window`, fixed 56px rows): about 30 rows exist at any time |
| Typing re-filters 50k items in the same render as the input | `useDeferredValue`: input is urgent, filtering + list are low priority. Lowercased names are precomputed once |
| Selecting a row re-renders everything | Selection lives in a tiny external store (`useSyncExternalStore`). Each row subscribes to one boolean, so a click re-renders only the old and new row; the details card is the only other subscriber |
| New props each render defeat `memo` | Stable `itemData`, `useCallback` handlers, `itemKey` by id, one shared `Intl.NumberFormat` |

## Files
- `main.tsx` entry: color-mode provider, generates the data, renders `App`.
- `App.tsx` page shell: header, main, footer.
- `layout/` `AppHeader` (logo, count, theme toggle), `AppFooter`.
- `theme/` `theme.ts` (light + dark palettes), `ColorModeProvider.tsx` (state, persistence, `useColorMode`).
- `domain/organisation.ts` the `Organisation` type and `STATUS_META` (label/colour per status).
- `components/OrganisationRow/` reusable row: `organisation`, `selected` in, `onSelect` out.
- `components/OrganisationDetailsCard/` reusable card: `organisation | null` in, optional `onClear` out. Handles its own empty state.
- `features/organisations/`
  - `OrganisationsScreen.tsx` the two-card layout, search text, selection store.
  - `OrganisationList.tsx` filtering, virtualization, `ConnectedRow` (store <-> row glue).
  - `SelectedOrganisationPanel.tsx` connects the details card to the store.
- `state/selectionStore.ts` the external selection store and its hooks.
- `hooks/useElementSize.ts` measures the list area for react-window.
- `data/generateOrgs.ts` deterministic 50,000 records (`Org`: id, name, status, memberCount, owner, createdAt). Replace with an API call.

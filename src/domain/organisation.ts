import type { Org } from '../data/generateOrgs';

export type Organisation = Org;
export type OrganisationStatus = Org['status'];

export const STATUS_META: Record<
  OrganisationStatus,
  { label: string; color: 'success' | 'warning' | 'error' | 'default' }
> = {
  active: { label: 'Active', color: 'success' },
  suspended: { label: 'Suspended', color: 'error' },
  inactive: { label: 'Inactive', color: 'default' },
};

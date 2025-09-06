export type FilterType = 'dropdown' | 'text' | 'dateRange';

export interface FilterConfig {
  id: string; // Corresponds to data key
  labelKey: string; // i18n key
  type: FilterType;
  options?: { value: string; label: string }[]; // For dropdowns
}

export const driverFilterConfig: FilterConfig[] = [
  {
    id: 'status',
    labelKey: 'filters.statusLabel',
    type: 'dropdown',
    options: [
      { value: '', label: 'All' },
      { value: 'Active', label: 'Active' },
      { value: 'Inactive', label: 'Inactive' },
    ],
  },
  {
    id: 'location',
    labelKey: 'filters.locationLabel',
    type: 'text',
  },
  {
    id: 'dateRange',
    labelKey: 'filters.dateRangeLabel',
    type: 'dateRange',
  },
];
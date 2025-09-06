import type { MRT_ColumnDef } from 'material-react-table';
import type { TFunction } from 'i18next';

// Define your data type
export type Driver = {
  id: string;
  name: string;
  location: string;
  status: string;
  lastTripDate: string;
  email: string;
  phone: string;
  licenseNumber: string;
  vehicleType: string;
  totalTrips: number;
  rating: number;
};

export const getDriverTableColumns = (t: TFunction): MRT_ColumnDef<Driver>[] => [
  {
    accessorKey: 'name',
    header: t('tableHeaders.name'),
  },
  {
    accessorKey: 'location',
    header: t('tableHeaders.location'),
  },
  {
    accessorKey: 'status',
    header: t('tableHeaders.status'),
  },
  {
    accessorKey: 'lastTripDate',
    header: t('tableHeaders.lastTripDate'),
    // You can format the date here
    Cell: ({ cell }) => new Date(cell.getValue<string>()).toLocaleDateString(),
  },
];
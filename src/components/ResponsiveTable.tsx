import React, { useState, useEffect } from 'react';
import { MaterialReactTable, type MRT_ColumnDef, type MRT_PaginationState } from 'material-react-table';
import { useMediaQuery, useTheme, Box } from '@mui/material';
import type { Driver } from '../config/tableConfig';

interface ResponsiveTableProps {
  columns: MRT_ColumnDef<Driver>[];
  data: Driver[];
  isLoading: boolean;
}

export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({ 
  columns, 
  data, 
  isLoading 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  
  // Pagination state
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: isMobile ? 5 : 10,
  });

  // Reset pagination to first page when data changes (due to filtering)
  useEffect(() => {
    setPagination(prev => ({
      ...prev,
      pageIndex: 0, // Reset to first page when data changes
    }));
  }, [data.length]); // Reset when the number of items changes

  // Calculate if current page is valid after filtering
  const totalPages = Math.ceil(data.length / pagination.pageSize);
  const currentPage = Math.min(pagination.pageIndex, Math.max(0, totalPages - 1));
  
  // Adjust pagination if current page is beyond available data
  useEffect(() => {
    if (pagination.pageIndex >= totalPages && totalPages > 0) {
      setPagination(prev => ({
        ...prev,
        pageIndex: Math.max(0, totalPages - 1),
      }));
    }
  }, [pagination.pageIndex, totalPages]);

  // Responsive column configuration
  const responsiveColumns = React.useMemo(() => {
    if (isMobile) {
      // On mobile, show only essential columns
      return columns.filter(col => 
        ['name', 'status'].includes(col.accessorKey as string)
      );
    } else if (isTablet) {
      // On tablet, show most important columns
      return columns.filter(col => 
        ['name', 'location', 'status', 'lastTripDate'].includes(col.accessorKey as string)
      );
    }
    // On desktop, show all columns
    return columns;
  }, [columns, isMobile, isTablet]);

  return (
    <Box sx={{ 
      width: '100%',
      '& .MuiTableContainer-root': {
        width: '100% !important',
        minWidth: '100% !important',
      },
      '& .MuiTable-root': {
        width: '100% !important',
        minWidth: '100% !important',
      },
      '& .MuiTableHead-root': {
        width: '100% !important',
      },
      '& .MuiTableBody-root': {
        width: '100% !important',
      }
    }}>
      <MaterialReactTable
        key={`table-${data.length}`} // Force re-render when data changes significantly
        columns={responsiveColumns}
        data={data}
        state={{ 
          isLoading,
          pagination 
        }}
        onPaginationChange={setPagination}
        enableSorting
        enableColumnFilters={false}
        enableGlobalFilter={false}
        enableDensityToggle={!isMobile}
        enableFullScreenToggle={!isMobile}
        enableHiding={!isMobile}
        enablePagination
        paginationDisplayMode={isMobile ? 'pages' : 'default'}
        initialState={{
          pagination: {
            pageIndex: 0,
            pageSize: isMobile ? 5 : 10,
          },
        }}
        muiTableContainerProps={{
          sx: {
            maxHeight: isMobile ? '400px' : '70vh',
            width: '100%',
            minWidth: '100%',
          },
        }}
        muiTableProps={{
          sx: {
            width: '100%',
            minWidth: '100%',
            tableLayout: 'auto',
          },
        }}
        muiTableHeadProps={{
          sx: {
            width: '100%',
          },
        }}
        muiTableBodyProps={{
          sx: {
            width: '100%',
          },
        }}
      muiTableHeadCellProps={{
        sx: {
          fontSize: isMobile ? '0.75rem' : '0.875rem',
          padding: isMobile ? '8px' : '16px',
        },
      }}
      muiTableBodyCellProps={{
        sx: {
          fontSize: isMobile ? '0.75rem' : '0.875rem',
          padding: isMobile ? '8px' : '16px',
        },
      }}
      muiTablePaginationProps={{
        rowsPerPageOptions: isMobile ? [5, 10] : [5, 10, 25, 50],
        showFirstButton: !isMobile,
        showLastButton: !isMobile,
        labelRowsPerPage: isMobile ? 'Rows:' : 'Rows per page:',
        labelDisplayedRows: ({ from, to, count }) => 
          isMobile ? `${from}-${to} of ${count}` : `${from}-${to} of ${count !== -1 ? count : `more than ${to}`}`,
      }}
      muiToolbarAlertBannerProps={{
        sx: {
          fontSize: isMobile ? '0.75rem' : '0.875rem',
        },
      }}
      />
    </Box>
  );
};

// /pages/DriverPage.tsx
import { useMemo, useState, useCallback } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getDriverTableColumns } from '../config/tableConfig';
import { FilterPanel } from '../components/FilterPanel';
import { useTableData } from '../hooks/useTableData';
import { PageHeader } from '../components/PageHeader';
import { TableExporter } from '../components/TableExporter';
import { ResponsiveTable } from '../components/ResponsiveTable';

const DriverPage = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const { data, isLoading } = useTableData(activeFilters);

  const columns = useMemo(() => getDriverTableColumns(t), [t]);

  const handleFilterChange = useCallback((filterId: string, value: any) => {
    setActiveFilters(prev => ({ ...prev, [filterId]: value }));
  }, []);

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      backgroundColor: 'grey.50',
      width: '100vw',
      maxWidth: '100vw',
      overflowX: 'hidden'
    }}>
      <PageHeader title={t('driverPage.title')} />

      <Box sx={{ 
        width: '100%', 
        maxWidth: '100%',
        px: { xs: 2, sm: 3, md: 4, lg: 6, xl: 8 },
        py: 2 
      }}>
        <FilterPanel activeFilters={activeFilters} onFilterChange={handleFilterChange} />
        
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 2,
          flexDirection: isMobile ? 'column' : 'row',
          gap: 2
        }}>
          <TableExporter tableData={data} columns={columns} />
        </Box>

        <ResponsiveTable
          columns={columns}
          data={data}
          isLoading={isLoading}
        />
      </Box>
    </Box>
  );
};

export default DriverPage;
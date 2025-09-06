import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { driverFilterConfig } from '../config/filterConfig';
import type { FilterConfig } from '../config/filterConfig';
import { DropdownFilter } from './filters/DropdownFilter';
import { TextFilter } from './filters/TextFilter';
import { DateRangeFilter } from './filters/DateRangeFilter';

interface FilterPanelProps {
  activeFilters: Record<string, any>;
  onFilterChange: (filterId: string, value: any) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ activeFilters, onFilterChange }) => {
  const { t } = useTranslation();

  const renderFilter = (config: FilterConfig) => {
    switch (config.type) {
      case 'dropdown':
        return (
          <DropdownFilter 
            key={config.id}
            config={config} 
            value={activeFilters[config.id]} 
            onChange={onFilterChange} 
          />
        );
      case 'text':
        return (
          <TextFilter 
            key={config.id}
            config={config} 
            value={activeFilters[config.id]} 
            onChange={onFilterChange} 
          />
        );
      case 'dateRange':
        return (
          <DateRangeFilter 
            key={config.id}
            config={config} 
            value={activeFilters[config.id]} 
            onChange={onFilterChange} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6" gutterBottom>
        {t('filters.title', 'Filters')}
      </Typography>
      <Box sx={{ 
        display: 'flex', 
        gap: 2, 
        flexWrap: 'wrap', 
        alignItems: 'center' 
      }}>
        {driverFilterConfig.map(renderFilter)}
      </Box>
    </Paper>
  );
};
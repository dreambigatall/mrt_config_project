import React, { useState } from 'react';
import { 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Box
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useTranslation } from 'react-i18next';
import type { FilterConfig } from '../../config/filterConfig';
import { getDateRangePresets } from '../../utils/filterUtils';

interface DateRangeFilterProps {
  config: FilterConfig;
  value: any;
  onChange: (filterId: string, value: any) => void;
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({ config, value, onChange }) => {
  const { t } = useTranslation();
  const [preset, setPreset] = useState('');
  const [customRange, setCustomRange] = useState({
    startDate: null as Date | null,
    endDate: null as Date | null,
  });

  const presets = getDateRangePresets();

  const handlePresetChange = (event: SelectChangeEvent) => {
    const selectedPreset = event.target.value;
    setPreset(selectedPreset);
    
    if (selectedPreset && presets[selectedPreset as keyof typeof presets]) {
      const range = presets[selectedPreset as keyof typeof presets];
      onChange(config.id, {
        startDate: range.startDate.toISOString().split('T')[0],
        endDate: range.endDate.toISOString().split('T')[0],
      });
    } else if (selectedPreset === 'custom') {
      // Keep current custom range or reset
      if (value?.startDate && value?.endDate) {
        setCustomRange({
          startDate: new Date(value.startDate),
          endDate: new Date(value.endDate),
        });
      }
    } else {
      onChange(config.id, null);
    }
  };

  const handleCustomDateChange = (field: 'startDate' | 'endDate') => (date: Date | null) => {
    const newRange = { ...customRange, [field]: date };
    setCustomRange(newRange);
    
    if (newRange.startDate && newRange.endDate) {
      onChange(config.id, {
        startDate: newRange.startDate.toISOString().split('T')[0],
        endDate: newRange.endDate.toISOString().split('T')[0],
      });
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>{t('filters.dateRange.label', 'Date Range')}</InputLabel>
          <Select
            value={preset}
            label={t('filters.dateRange.label', 'Date Range')}
            onChange={handlePresetChange}
          >
            <MenuItem value="">{t('filters.dateRange.allDates', 'All Dates')}</MenuItem>
            <MenuItem value="last7days">{t('filters.dateRange.last7days', 'Last 7 days')}</MenuItem>
            <MenuItem value="last30days">{t('filters.dateRange.last30days', 'Last 30 days')}</MenuItem>
            <MenuItem value="lastQuarter">{t('filters.dateRange.lastQuarter', 'Last quarter')}</MenuItem>
            <MenuItem value="lastYear">{t('filters.dateRange.lastYear', 'Last year')}</MenuItem>
            <MenuItem value="last5Years">{t('filters.dateRange.last5Years', 'Last 5 years')}</MenuItem>
            <MenuItem value="custom">{t('filters.dateRange.custom', 'Custom range')}</MenuItem>
          </Select>
        </FormControl>

        {preset === 'custom' && (
          <>
            <DatePicker
              label={t('filters.dateRange.startDate', 'Start Date')}
              value={customRange.startDate}
              onChange={handleCustomDateChange('startDate')}
              slotProps={{ textField: { size: 'small' } }}
            />
            <DatePicker
              label={t('filters.dateRange.endDate', 'End Date')}
              value={customRange.endDate}
              onChange={handleCustomDateChange('endDate')}
              slotProps={{ textField: { size: 'small' } }}
            />
          </>
        )}
      </Box>
    </LocalizationProvider>
  );
};

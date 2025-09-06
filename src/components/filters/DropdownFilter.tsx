import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import type { FilterConfig } from '../../config/filterConfig';

interface DropdownFilterProps {
  config: FilterConfig;
  value: any;
  onChange: (filterId: string, value: any) => void;
}

export const DropdownFilter: React.FC<DropdownFilterProps> = ({ config, value, onChange }) => {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(config.id, event.target.value);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 150 }}>
      <InputLabel id={`${config.id}-label`}>
        {config.labelKey}
      </InputLabel>
      <Select
        labelId={`${config.id}-label`}
        value={value || ''}
        label={config.labelKey}
        onChange={handleChange}
      >
        {config.options?.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

import React, { useState, useEffect } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import type { FilterConfig } from '../../config/filterConfig';
import { appConfig } from '../../config/appConfig';

interface TextFilterProps {
  config: FilterConfig;
  value: any;
  onChange: (filterId: string, value: any) => void;
}

export const TextFilter: React.FC<TextFilterProps> = ({ config, value, onChange }) => {
  const [inputValue, setInputValue] = useState(value || '');

  // Debounce the input
  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(config.id, inputValue);
    }, appConfig.filters.debounceDelay);

    return () => clearTimeout(timer);
  }, [inputValue, config.id, onChange]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <TextField
      size="small"
      placeholder={config.labelKey}
      value={inputValue}
      onChange={handleChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
      sx={{ minWidth: 200 }}
    />
  );
};

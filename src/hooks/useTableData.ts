// /hooks/useTableData.ts
import { useState, useEffect } from 'react';
import { appConfig } from '../config/appConfig';
import mockData from '../assets/mockDrivers';
import { fetchDrivers } from '../api/driverService';
import { applyClientSideFilters } from '../utils/filterUtils';
import type { Driver } from '../config/tableConfig';

export const useTableData = (activeFilters: Record<string, any>) => {
  const [data, setData] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      if (appConfig.useMockData) {
        // Client-side filtering
        const filteredData = applyClientSideFilters(mockData, activeFilters);
        setData(filteredData);
      } else {
        // Server-side filtering (API call)
        // The API is expected to handle the filtering
        const apiData = await fetchDrivers(activeFilters);
        setData(apiData);
      }
      setIsLoading(false);
    };

    loadData();
  }, [activeFilters]); // Re-run effect when filters change

  return { data, isLoading };
};
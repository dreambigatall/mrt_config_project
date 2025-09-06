import type { Driver } from '../config/tableConfig';

export interface FilterValues {
  [key: string]: any;
}

export const applyClientSideFilters = (data: Driver[], filters: FilterValues): Driver[] => {
  return data.filter(driver => {
    // Status filter
    if (filters.status && filters.status !== '' && driver.status !== filters.status) {
      return false;
    }

    // Location filter (case-insensitive text search)
    if (filters.location && filters.location.trim() !== '') {
      const searchTerm = filters.location.toLowerCase().trim();
      const driverLocation = driver.location.toLowerCase();
      if (!driverLocation.includes(searchTerm)) {
        return false;
      }
    }

    // Date range filter
    if (filters.dateRange) {
      const { startDate, endDate } = filters.dateRange;
      const driverDate = new Date(driver.lastTripDate);
      
      // Normalize dates to start/end of day for proper comparison
      if (startDate) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        if (driverDate < start) {
          return false;
        }
      }
      
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        if (driverDate > end) {
          return false;
        }
      }
    }

    return true;
  });
};

export const getDateRangePresets = () => {
  const today = new Date();
  
  return {
    'last7days': {
      startDate: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
      endDate: today,
    },
    'last30days': {
      startDate: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000),
      endDate: today,
    },
    'lastQuarter': {
      startDate: new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000),
      endDate: today,
    },
    'lastYear': {
      startDate: new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000),
      endDate: today,
    },
    'last5Years': {
      startDate: new Date(today.getTime() - 5 * 365 * 24 * 60 * 60 * 1000),
      endDate: today,
    },
  };
};

export const formatDateForFilter = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

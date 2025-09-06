import { appConfig } from '../config/appConfig';

// A type for the filter parameters you'll send to the API
export interface DriverApiFilters {
  status?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
}

export const fetchDrivers = async (filters: DriverApiFilters) => {
  const queryParams = new URLSearchParams(filters as any).toString();
  const response = await fetch(`${appConfig.apiBaseUrl}/drivers?${queryParams}`);
  if (!response.ok) {
    throw new Error('Failed to fetch drivers');
  }
  return response.json();
};
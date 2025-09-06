// Configuration for switching between mock data and API
export const appConfig = {
  // Set to true to use mock data, false to use API
  useMockData: true,
  
  // API configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  
  // Table configuration
  table: {
    pageSize: 10,
    enablePagination: true,
    enableSorting: true,
  },
  
  // Filter configuration
  filters: {
    debounceDelay: 300, // ms for text search debouncing
    dateRangePresets: [
      { label: 'Last 7 days', value: 7 },
      { label: 'Last 30 days', value: 30 },
      { label: 'Last quarter', value: 90 },
      { label: 'Last year', value: 365 },
      { label: 'Last 5 years', value: 1825 },
    ],
  },
  
  // Export configuration
  export: {
    csv: {
      filename: 'drivers-export.csv',
      delimiter: ',',
    },
    excel: {
      filename: 'drivers-export.xlsx',
      sheetName: 'Drivers',
    },
    pdf: {
      filename: 'drivers-export.pdf',
      title: 'Driver Report',
      orientation: 'landscape' as const,
    },
  },
};
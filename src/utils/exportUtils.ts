import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import type { Driver } from '../config/tableConfig';
import type { MRT_ColumnDef } from 'material-react-table';

// Dynamic import for jspdf-autotable
const loadAutoTable = async () => {
  try {
    const autoTableModule = await import('jspdf-autotable');
    return autoTableModule.default;
  } catch (error) {
    console.error('Failed to load jspdf-autotable:', error);
    throw new Error('PDF table generation not available');
  }
};

export interface ExportOptions {
  filename?: string;
  title?: string;
  includeHeaders?: boolean;
}

export const exportToCSV = (data: Driver[], columns: MRT_ColumnDef<Driver>[], options: ExportOptions = {}) => {
  const { filename = 'drivers-export.csv' } = options;
  
  // Prepare headers
  const headers = columns.map(col => col.header as string);
  
  // Prepare data rows
  const rows = data.map(driver => 
    columns.map(col => {
      const value = driver[col.accessorKey as keyof Driver];
      return value ? String(value) : '';
    })
  );
  
  // Combine headers and data
  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');
  
  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

export const exportToExcel = (data: Driver[], columns: MRT_ColumnDef<Driver>[], options: ExportOptions = {}) => {
  const { filename = 'drivers-export.xlsx', title = 'Driver Report' } = options;
  
  // Prepare headers
  const headers = columns.map(col => col.header as string);
  
  // Prepare data
  const worksheetData = [
    headers,
    ...data.map(driver => 
      columns.map(col => {
        const value = driver[col.accessorKey as keyof Driver];
        return value ? String(value) : '';
      })
    )
  ];
  
  // Create workbook and worksheet
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  
  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Drivers');
  
  // Generate and download file
  XLSX.writeFile(workbook, filename);
};

export const exportToPDF = async (data: Driver[], columns: MRT_ColumnDef<Driver>[], options: ExportOptions = {}) => {
  try {
    const { filename = 'drivers-export.pdf', title = 'Driver Report' } = options;
    
    // Load autoTable plugin
    const autoTable = await loadAutoTable();
    
    // Create new PDF document
    const doc = new jsPDF('landscape');
    
    // Add title
    doc.setFontSize(16);
    doc.text(title, 14, 22);
    
    // Prepare table data
    const headers = columns.map(col => col.header as string);
    const rows = data.map(driver => 
      columns.map(col => {
        const value = driver[col.accessorKey as keyof Driver];
        return value ? String(value) : '';
      })
    );
    
    // Add table
    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 30,
      styles: {
        fontSize: 8,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [25, 118, 210], // Material-UI primary color
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
    });
    
    // Save the PDF
    doc.save(filename);
  } catch (error) {
    console.error('PDF export error:', error);
    throw new Error('Failed to export PDF. Please try again.');
  }
};

export const exportToQuickBooks = (data: Driver[], options: ExportOptions = {}) => {
  const { filename = 'drivers-quickbooks.json' } = options;
  
  // Transform data to QuickBooks format
  const quickBooksData = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    entityType: 'drivers',
    data: data.map(driver => ({
      Name: driver.name,
      CompanyName: `Driver ${driver.id}`,
      Email: driver.email,
      Phone: driver.phone,
      Address: {
        Line1: driver.location,
        City: driver.location.split(',')[0]?.trim() || '',
        State: driver.location.split(',')[1]?.trim() || '',
        Country: 'USA',
      },
      CustomFields: {
        LicenseNumber: driver.licenseNumber,
        VehicleType: driver.vehicleType,
        Status: driver.status,
        LastTripDate: driver.lastTripDate,
        TotalTrips: driver.totalTrips,
        Rating: driver.rating,
      },
    })),
  };
  
  // Create and download JSON file
  const blob = new Blob([JSON.stringify(quickBooksData, null, 2)], { 
    type: 'application/json;charset=utf-8;' 
  });
  saveAs(blob, filename);
};

export const exportToFMCSA = async (data: Driver[], options: ExportOptions = {}) => {
  try {
    const { filename = 'drivers-fmcsa.pdf', title = 'FMCSA Driver Report' } = options;
    
    // Load autoTable plugin
    const autoTable = await loadAutoTable();
    
    // Create new PDF document
    const doc = new jsPDF('portrait');
    
    // Add FMCSA header
    doc.setFontSize(20);
    doc.text('FEDERAL MOTOR CARRIER SAFETY ADMINISTRATION', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text('DRIVER INFORMATION REPORT', 105, 30, { align: 'center' });
    
    // Add report date
    doc.setFontSize(10);
    doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 14, 40);
    
    // Prepare FMCSA-specific data
    const fmcsaData = data.map(driver => [
      driver.name,
      driver.licenseNumber,
      driver.status,
      driver.lastTripDate,
      driver.location,
      driver.vehicleType,
      driver.totalTrips.toString(),
      driver.rating.toString(),
    ]);
    
    // Add table with FMCSA-specific headers
    autoTable(doc, {
      head: [['Driver Name', 'License #', 'Status', 'Last Trip', 'Location', 'Vehicle Type', 'Total Trips', 'Rating']],
      body: fmcsaData,
      startY: 50,
      styles: {
        fontSize: 8,
        cellPadding: 2,
      },
      headStyles: {
        fillColor: [0, 0, 0], // Black header
        textColor: 255,
        fontStyle: 'bold',
      },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 25 },
        2: { cellWidth: 20 },
        3: { cellWidth: 25 },
        4: { cellWidth: 35 },
        5: { cellWidth: 20 },
        6: { cellWidth: 20 },
        7: { cellWidth: 15 },
      },
    });
    
    // Add FMCSA footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.text('This report is generated for FMCSA compliance purposes.', 14, doc.internal.pageSize.height - 10);
    }
    
    // Save the PDF
    doc.save(filename);
  } catch (error) {
    console.error('FMCSA PDF export error:', error);
    throw new Error('Failed to export FMCSA PDF. Please try again.');
  }
};

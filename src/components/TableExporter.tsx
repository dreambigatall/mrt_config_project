import React from 'react';
import { Button, Menu, MenuItem, ListItemIcon, ListItemText, Snackbar, Alert } from '@mui/material';
import { 
  FileDownload as DownloadIcon,
  TableChart as CsvIcon,
  TableView as ExcelIcon,
  PictureAsPdf as PdfIcon,
  AccountTree as QuickBooksIcon,
  Description as FmcsaIcon
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import type { Driver } from '../config/tableConfig';
import type { MRT_ColumnDef } from 'material-react-table';
import { 
  exportToCSV, 
  exportToExcel, 
  exportToPDF, 
  exportToQuickBooks, 
  exportToFMCSA 
} from '../utils/exportUtils';

interface TableExporterProps {
  tableData: Driver[];
  columns: MRT_ColumnDef<Driver>[];
}

export const TableExporter: React.FC<TableExporterProps> = ({ tableData, columns }) => {
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [snackbar, setSnackbar] = React.useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success'
  });
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const showSnackbar = (message: string, severity: 'success' | 'error' = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleExport = async (format: string) => {
    try {
      const timestamp = new Date().toISOString().split('T')[0];
      
      switch (format) {
        case 'csv':
          exportToCSV(tableData, columns, { filename: `drivers-${timestamp}.csv` });
          showSnackbar(t('export.success.csv', 'CSV exported successfully!'));
          break;
        case 'excel':
          exportToExcel(tableData, columns, { filename: `drivers-${timestamp}.xlsx` });
          showSnackbar(t('export.success.excel', 'Excel file exported successfully!'));
          break;
        case 'pdf':
          try {
            await exportToPDF(tableData, columns, { filename: `drivers-${timestamp}.pdf` });
            showSnackbar(t('export.success.pdf', 'PDF exported successfully!'));
          } catch (pdfError) {
            console.error('PDF export error:', pdfError);
            showSnackbar(t('export.error.pdf', 'PDF export failed. Please check your browser settings.'), 'error');
          }
          break;
        case 'quickbooks':
          exportToQuickBooks(tableData, { filename: `drivers-quickbooks-${timestamp}.json` });
          showSnackbar(t('export.success.quickbooks', 'QuickBooks format exported successfully!'));
          break;
        case 'fmcsa':
          try {
            await exportToFMCSA(tableData, { filename: `drivers-fmcsa-${timestamp}.pdf` });
            showSnackbar(t('export.success.fmcsa', 'FMCSA PDF generated successfully!'));
          } catch (fmcsaError) {
            console.error('FMCSA export error:', fmcsaError);
            showSnackbar(t('export.error.fmcsa', 'FMCSA PDF export failed. Please check your browser settings.'), 'error');
          }
          break;
        default:
          showSnackbar(t('export.error.unknown', 'Unknown export format'), 'error');
      }
    } catch (error) {
      console.error('Export error:', error);
      showSnackbar(t('export.error.general', 'Export failed. Please try again.'), 'error');
    }
    handleClose();
  };

  return (
    <>
      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        onClick={handleClick}
        sx={{ mb: 2 }}
        disabled={tableData.length === 0}
      >
        {t('export.exportButton')} ({tableData.length})
      </Button>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <MenuItem onClick={() => handleExport('csv')}>
          <ListItemIcon>
            <CsvIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('export.csv')}</ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => handleExport('excel')}>
          <ListItemIcon>
            <ExcelIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('export.excel')}</ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => handleExport('pdf')}>
          <ListItemIcon>
            <PdfIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('export.pdf')}</ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => handleExport('quickbooks')}>
          <ListItemIcon>
            <QuickBooksIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('export.quickbooks')}</ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => handleExport('fmcsa')}>
          <ListItemIcon>
            <FmcsaIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('export.fmcsa')}</ListItemText>
        </MenuItem>
      </Menu>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

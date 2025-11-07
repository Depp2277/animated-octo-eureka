import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import { Add as AddIcon, MoreVert as MoreVertIcon } from '@mui/icons-material';
import { invoiceService } from '../services/invoiceService';
import { Invoice, InvoiceStatus } from '../types';
import { format } from 'date-fns';

const statusLabels: Record<InvoiceStatus, string> = {
  ISSUED: 'Выпущен',
  SENT: 'Отправлен',
  OVERDUE: 'Просрочен',
  PAID: 'Оплачен',
  CANCELLED: 'Отменен',
};

const statusColors: Record<InvoiceStatus, 'default' | 'primary' | 'warning' | 'success' | 'error'> = {
  ISSUED: 'default',
  SENT: 'primary',
  OVERDUE: 'warning',
  PAID: 'success',
  CANCELLED: 'error',
};

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      const data = await invoiceService.getAll();
      setInvoices(data);
    } catch (error) {
      console.error('Failed to load invoices:', error);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, invoice: Invoice) => {
    setAnchorEl(event.currentTarget);
    setSelectedInvoice(invoice);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedInvoice(null);
  };

  const handleStatusChange = async (status: InvoiceStatus) => {
    if (selectedInvoice) {
      try {
        await invoiceService.updateStatus(selectedInvoice.id, status);
        loadInvoices();
        handleMenuClose();
      } catch (error) {
        console.error('Failed to update status:', error);
      }
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Инвойсы
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          Создать инвойс
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Номер</TableCell>
              <TableCell>Контракт</TableCell>
              <TableCell>Дата выпуска</TableCell>
              <TableCell>Срок оплаты</TableCell>
              <TableCell>Сумма</TableCell>
              <TableCell>Статус</TableCell>
              <TableCell align="right">Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>{invoice.invoiceNumber}</TableCell>
                <TableCell>{invoice.contract?.contractNumber || '-'}</TableCell>
                <TableCell>{format(new Date(invoice.issueDate), 'dd.MM.yyyy')}</TableCell>
                <TableCell>{format(new Date(invoice.dueDate), 'dd.MM.yyyy')}</TableCell>
                <TableCell>
                  {invoice.amount.toLocaleString()} {invoice.currency}
                </TableCell>
                <TableCell>
                  <Chip
                    label={statusLabels[invoice.status]}
                    color={statusColors[invoice.status]}
                    size="small"
                  />
                  {invoice.sentDate && (
                    <Typography variant="caption" display="block" color="text.secondary">
                      Отправлен: {format(new Date(invoice.sentDate), 'dd.MM.yyyy')}
                    </Typography>
                  )}
                  {invoice.paidDate && (
                    <Typography variant="caption" display="block" color="text.secondary">
                      Оплачен: {format(new Date(invoice.paidDate), 'dd.MM.yyyy')}
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={(e) => handleMenuOpen(e, invoice)} size="small">
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleStatusChange(InvoiceStatus.SENT)}>
          Отметить как отправленный
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange(InvoiceStatus.PAID)}>
          Отметить как оплаченный
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange(InvoiceStatus.CANCELLED)}>
          Отменить
        </MenuItem>
      </Menu>
    </Container>
  );
}

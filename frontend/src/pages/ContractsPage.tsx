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
  IconButton,
  Chip,
} from '@mui/material';
import { Add as AddIcon, Visibility as VisibilityIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { contractService } from '../services/contractService';
import { Contract, ContractStatus } from '../types';
import { format } from 'date-fns';

const statusLabels: Record<ContractStatus, string> = {
  DRAFT: 'Черновик',
  ACTIVE: 'Активный',
  COMPLETED: 'Завершен',
  CANCELLED: 'Отменен',
};

const statusColors: Record<ContractStatus, 'default' | 'primary' | 'success' | 'error'> = {
  DRAFT: 'default',
  ACTIVE: 'primary',
  COMPLETED: 'success',
  CANCELLED: 'error',
};

export default function ContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      const data = await contractService.getAll();
      setContracts(data);
    } catch (error) {
      console.error('Failed to load contracts:', error);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Контракты
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          Создать контракт
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Номер контракта</TableCell>
              <TableCell>Клиент</TableCell>
              <TableCell>Дата подписания</TableCell>
              <TableCell>Сумма</TableCell>
              <TableCell>Статус</TableCell>
              <TableCell align="right">Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {contracts.map((contract) => (
              <TableRow key={contract.id}>
                <TableCell>{contract.contractNumber}</TableCell>
                <TableCell>{contract.client?.name || '-'}</TableCell>
                <TableCell>{format(new Date(contract.signDate), 'dd.MM.yyyy')}</TableCell>
                <TableCell>
                  {contract.totalAmount
                    ? `${contract.totalAmount.toLocaleString()} ${contract.currency}`
                    : '-'}
                </TableCell>
                <TableCell>
                  <Chip
                    label={statusLabels[contract.status]}
                    color={statusColors[contract.status]}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => navigate(`/contracts/${contract.id}`)} size="small">
                    <VisibilityIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

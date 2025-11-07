import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Grid,
  Divider,
  Chip,
  IconButton,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { contractService } from '../services/contractService';
import { Contract, ContractStatus } from '../types';
import { format } from 'date-fns';

const statusLabels: Record<ContractStatus, string> = {
  DRAFT: 'Черновик',
  ACTIVE: 'Активный',
  COMPLETED: 'Завершен',
  CANCELLED: 'Отменен',
};

export default function ContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [contract, setContract] = useState<Contract | null>(null);

  useEffect(() => {
    if (id) {
      loadContract(id);
    }
  }, [id]);

  const loadContract = async (contractId: string) => {
    try {
      const data = await contractService.getById(contractId);
      setContract(data);
    } catch (error) {
      console.error('Failed to load contract:', error);
    }
  };

  if (!contract) {
    return <Typography>Загрузка...</Typography>;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 3 }}>
        <IconButton onClick={() => navigate('/contracts')} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="span">
          Контракт {contract.contractNumber}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Основная информация
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Клиент
                </Typography>
                <Typography variant="body1">{contract.client?.name}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Дата подписания
                </Typography>
                <Typography variant="body1">
                  {format(new Date(contract.signDate), 'dd.MM.yyyy')}
                </Typography>
              </Box>
              {contract.deliveryDate && (
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Дата поставки
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(contract.deliveryDate), 'dd.MM.yyyy')}
                  </Typography>
                </Box>
              )}
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Сумма
                </Typography>
                <Typography variant="body1">
                  {contract.totalAmount
                    ? `${contract.totalAmount.toLocaleString()} ${contract.currency}`
                    : 'Не указана'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Статус
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Chip label={statusLabels[contract.status]} color="primary" />
                </Box>
              </Box>
              {contract.notes && (
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Примечания
                  </Typography>
                  <Typography variant="body1">{contract.notes}</Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Товары по контракту
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {contract.products && contract.products.length > 0 ? (
              contract.products.map((product) => (
                <Box key={product.id} sx={{ mb: 2 }}>
                  <Typography variant="body1" fontWeight="bold">
                    {product.productName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Количество: {product.quantity} {product.unit}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Цена: {product.pricePerUnit.toLocaleString()} {contract.currency}/{product.unit}
                  </Typography>
                  <Typography variant="body2">
                    Сумма: {product.totalPrice.toLocaleString()} {contract.currency}
                  </Typography>
                  <Divider sx={{ mt: 1 }} />
                </Box>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                Товары не добавлены
              </Typography>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Инвойсы
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {contract.invoices && contract.invoices.length > 0 ? (
              <Box>
                {contract.invoices.map((invoice) => (
                  <Box key={invoice.id} sx={{ mb: 2 }}>
                    <Typography variant="body1">
                      {invoice.invoiceNumber} - {invoice.amount.toLocaleString()} {invoice.currency}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Статус: {invoice.status} | Срок оплаты:{' '}
                      {format(new Date(invoice.dueDate), 'dd.MM.yyyy')}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Инвойсы не созданы
              </Typography>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Отгрузки
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {contract.shipments && contract.shipments.length > 0 ? (
              <Box>
                {contract.shipments.map((shipment) => (
                  <Box key={shipment.id} sx={{ mb: 2 }}>
                    <Typography variant="body1">{shipment.shipmentNumber}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {shipment.originLocation} → {shipment.destination}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Дата: {format(new Date(shipment.shipmentDate), 'dd.MM.yyyy')} | Статус:{' '}
                      {shipment.status}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Отгрузки не созданы
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

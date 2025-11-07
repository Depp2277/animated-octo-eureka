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
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import api from '../services/api';
import { Shipment, ShipmentStatus } from '../types';
import { format } from 'date-fns';

const statusLabels: Record<ShipmentStatus, string> = {
  PREPARING: 'Подготовка',
  IN_TRANSIT: 'В пути',
  DELIVERED: 'Доставлено',
  CANCELLED: 'Отменено',
};

const statusColors: Record<ShipmentStatus, 'default' | 'primary' | 'success' | 'error'> = {
  PREPARING: 'default',
  IN_TRANSIT: 'primary',
  DELIVERED: 'success',
  CANCELLED: 'error',
};

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    loadShipments();
  }, []);

  const loadShipments = async () => {
    try {
      const response = await api.get('/shipments');
      setShipments(response.data);
    } catch (error) {
      console.error('Failed to load shipments:', error);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Отгрузки
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          Создать отгрузку
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Номер отгрузки</TableCell>
              <TableCell>Контракт</TableCell>
              <TableCell>Дата отгрузки</TableCell>
              <TableCell>Откуда</TableCell>
              <TableCell>Куда</TableCell>
              <TableCell>Статус</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {shipments.map((shipment) => (
              <TableRow key={shipment.id}>
                <TableCell>{shipment.shipmentNumber}</TableCell>
                <TableCell>{shipment.contract?.contractNumber || '-'}</TableCell>
                <TableCell>{format(new Date(shipment.shipmentDate), 'dd.MM.yyyy')}</TableCell>
                <TableCell>{shipment.originLocation}</TableCell>
                <TableCell>{shipment.destination}</TableCell>
                <TableCell>
                  <Chip
                    label={statusLabels[shipment.status]}
                    color={statusColors[shipment.status]}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

import { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
} from '@mui/material';
import {
  People as PeopleIcon,
  Description as DescriptionIcon,
  Receipt as ReceiptIcon,
  LocalShipping as LocalShippingIcon,
} from '@mui/icons-material';
import { clientService } from '../services/clientService';
import { contractService } from '../services/contractService';
import { invoiceService } from '../services/invoiceService';

interface StatCard {
  title: string;
  value: number;
  icon: JSX.Element;
  color: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    clients: 0,
    contracts: 0,
    invoices: 0,
    activeContracts: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [clients, contracts, invoices] = await Promise.all([
        clientService.getAll(),
        contractService.getAll(),
        invoiceService.getAll(),
      ]);

      const activeContracts = contracts.filter(c => c.status === 'ACTIVE').length;

      setStats({
        clients: clients.length,
        contracts: contracts.length,
        invoices: invoices.length,
        activeContracts,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const statCards: StatCard[] = [
    {
      title: 'Клиенты',
      value: stats.clients,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: '#1976d2',
    },
    {
      title: 'Контракты',
      value: stats.contracts,
      icon: <DescriptionIcon sx={{ fontSize: 40 }} />,
      color: '#388e3c',
    },
    {
      title: 'Активные контракты',
      value: stats.activeContracts,
      icon: <LocalShippingIcon sx={{ fontSize: 40 }} />,
      color: '#f57c00',
    },
    {
      title: 'Инвойсы',
      value: stats.invoices,
      icon: <ReceiptIcon sx={{ fontSize: 40 }} />,
      color: '#7b1fa2',
    },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Панель управления
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Обзор системы управления торговыми контрактами
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {statCards.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.title}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography color="text.secondary" gutterBottom variant="overline">
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Возможности системы
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" paragraph>
                • Управление клиентами и их контактной информацией
              </Typography>
              <Typography variant="body1" paragraph>
                • Создание и отслеживание торговых контрактов
              </Typography>
              <Typography variant="body1" paragraph>
                • Учет товаров по контрактам с возможностью частичных отгрузок
              </Typography>
              <Typography variant="body1" paragraph>
                • Управление отгрузками из разных мест
              </Typography>
              <Typography variant="body1" paragraph>
                • Отслеживание статусов инвойсов (выпущен, отправлен, оплачен)
              </Typography>
              <Typography variant="body1" paragraph>
                • Хранение документов (контракты, коносаменты, сертификаты в формате PDF)
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

import { Router } from 'express';
import {
  getAllInvoices,
  getInvoiceById,
  getInvoicesByContract,
  createInvoice,
  updateInvoice,
  updateInvoiceStatus,
  deleteInvoice
} from '../controllers/invoice.controller';

const router = Router();

router.get('/', getAllInvoices);
router.get('/:id', getInvoiceById);
router.get('/contract/:contractId', getInvoicesByContract);
router.post('/', createInvoice);
router.put('/:id', updateInvoice);
router.patch('/:id/status', updateInvoiceStatus);
router.delete('/:id', deleteInvoice);

export default router;

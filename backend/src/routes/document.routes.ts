import { Router } from 'express';
import { upload } from '../middleware/upload';
import {
  uploadDocument,
  getDocumentsByContract,
  getDocumentsByShipment,
  getDocumentsByInvoice,
  getDocumentById,
  downloadDocument,
  deleteDocument
} from '../controllers/document.controller';

const router = Router();

router.post('/upload', upload.single('file'), uploadDocument);
router.get('/contract/:contractId', getDocumentsByContract);
router.get('/shipment/:shipmentId', getDocumentsByShipment);
router.get('/invoice/:invoiceId', getDocumentsByInvoice);
router.get('/:id', getDocumentById);
router.get('/:id/download', downloadDocument);
router.delete('/:id', deleteDocument);

export default router;

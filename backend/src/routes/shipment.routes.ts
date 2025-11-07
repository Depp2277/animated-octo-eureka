import { Router } from 'express';
import {
  getAllShipments,
  getShipmentById,
  getShipmentsByContract,
  createShipment,
  updateShipment,
  deleteShipment,
  addShipmentItem,
  updateShipmentItem,
  deleteShipmentItem
} from '../controllers/shipment.controller';

const router = Router();

router.get('/', getAllShipments);
router.get('/:id', getShipmentById);
router.get('/contract/:contractId', getShipmentsByContract);
router.post('/', createShipment);
router.put('/:id', updateShipment);
router.delete('/:id', deleteShipment);

// Shipment items
router.post('/items', addShipmentItem);
router.put('/items/:id', updateShipmentItem);
router.delete('/items/:id', deleteShipmentItem);

export default router;

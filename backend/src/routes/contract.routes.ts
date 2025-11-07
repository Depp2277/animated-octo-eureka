import { Router } from 'express';
import {
  getAllContracts,
  getContractById,
  createContract,
  updateContract,
  deleteContract,
  getContractsByClient
} from '../controllers/contract.controller';

const router = Router();

router.get('/', getAllContracts);
router.get('/:id', getContractById);
router.get('/client/:clientId', getContractsByClient);
router.post('/', createContract);
router.put('/:id', updateContract);
router.delete('/:id', deleteContract);

export default router;

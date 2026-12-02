import { Router } from 'express';
import {
  createRegistration,
  getRegistrations,
  cancelRegistration,
} from '../controllers/registrationController.controller.js';

const router = Router();

router.post('/', createRegistration);
router.get('/', getRegistrations);
router.patch('/:id/cancel', cancelRegistration);

export default router;

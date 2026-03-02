import express from 'express';
import { registerClient, authUser } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerClient);
router.post('/login', authUser);

export default router;

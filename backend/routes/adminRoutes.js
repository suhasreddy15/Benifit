import express from 'express';
import {
    getUsers,
    getAllProjects,
    getApplications,
    approveFreelancer,
    rejectFreelancer,
    getPlatformStats,
    changeAdminPassword
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/users', protect, admin, getUsers);
router.get('/projects', protect, admin, getAllProjects);
router.get('/applications', protect, admin, getApplications);
router.put('/approve/:id', protect, admin, approveFreelancer);
router.put('/reject/:id', protect, admin, rejectFreelancer);
router.get('/stats', protect, admin, getPlatformStats);
router.put('/change-password', protect, admin, changeAdminPassword);

export default router;

import express from 'express';
import {
    createProposal,
    getProposalsByProject,
    acceptProposal,
    rejectProposal,
    getMyProposals,
    counterProposal,
    freelancerAcceptCounter,
    freelancerRejectCounter
} from '../controllers/proposalController.js';
import { protect, freelancer, client } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, freelancer, createProposal);
router.get('/mine', protect, freelancer, getMyProposals);
router.get('/:projectId', protect, client, getProposalsByProject);
router.patch('/:id/accept', protect, client, acceptProposal);
router.patch('/:id/reject', protect, client, rejectProposal);
router.patch('/:id/counter', protect, client, counterProposal);

router.patch('/:id/freelancer/accept', protect, freelancer, freelancerAcceptCounter);
router.patch('/:id/freelancer/reject', protect, freelancer, freelancerRejectCounter);

export default router;

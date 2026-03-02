import Proposal from '../models/Proposal.js';
import Project from '../models/Project.js';

// @desc    Create a new proposal
// @route   POST /api/proposals
// @access  Private (Freelancer only)
export const createProposal = async (req, res) => {
    try {
        const { projectId, bidAmount, proposalText } = req.body;

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Checking if already applied
        const existingProposal = await Proposal.findOne({
            projectId: project._id,
            freelancerId: req.user._id
        });

        if (existingProposal) {
            return res.status(400).json({ message: 'You have already placed a bid for this project' });
        }

        const proposal = new Proposal({
            projectId,
            freelancerId: req.user._id,
            bidAmount,
            proposalText
        });

        const createdProposal = await proposal.save();
        res.status(201).json(createdProposal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all proposals for a specific project
// @route   GET /api/proposals/:projectId
// @access  Private (Client - owner of project only)
export const getProposalsByProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Make sure only the person who created the project can see its proposals
        if (project.clientId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to view these proposals' });
        }

        const proposals = await Proposal.find({ projectId: req.params.projectId })
            .populate('freelancerId', 'name email');

        res.json(proposals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get proposals created by the logged-in freelancer
// @route   GET /api/proposals/mine
// @access  Private (Freelancer only)
export const getMyProposals = async (req, res) => {
    try {
        const proposals = await Proposal.find({ freelancerId: req.user._id })
            .populate('projectId', 'title budget clientId')
            .sort({ createdAt: -1 });

        res.json(proposals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Accept a proposal
// @route   PATCH /api/proposals/:id/accept
// @access  Private (Client - owner of project only)
export const acceptProposal = async (req, res) => {
    try {
        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: 'Proposal not found' });
        }

        const project = await Project.findById(proposal.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        if (project.clientId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this proposal' });
        }

        proposal.status = 'accepted';
        const updated = await proposal.save();

        // Also update the Project automatically!
        project.status = 'in_progress';
        project.assignedFreelancer = proposal.freelancerId;
        project.finalBudget = proposal.bidAmount;
        await project.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Reject a proposal
// @route   PATCH /api/proposals/:id/reject
// @access  Private (Client - owner of project only)
export const rejectProposal = async (req, res) => {
    try {
        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: 'Proposal not found' });
        }

        const project = await Project.findById(proposal.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        if (project.clientId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this proposal' });
        }

        proposal.status = 'rejected';
        const updated = await proposal.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Set a client counter-offer and optional message
// @route   PATCH /api/proposals/:id/counter
// @access  Private (Client - owner of project only)
export const counterProposal = async (req, res) => {
    try {
        const { clientCounterAmount, clientMessage } = req.body;

        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: 'Proposal not found' });
        }

        const project = await Project.findById(proposal.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        if (project.clientId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this proposal' });
        }

        if (clientCounterAmount != null) {
            proposal.clientCounterAmount = clientCounterAmount;
        }
        if (clientMessage != null) {
            proposal.clientMessage = clientMessage;
        }

        const updated = await proposal.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Freelancer accept a counter offer
// @route   PATCH /api/proposals/:id/freelancer/accept
// @access  Private (Freelancer - owner of proposal only)
export const freelancerAcceptCounter = async (req, res) => {
    try {
        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: 'Proposal not found' });
        }

        if (proposal.freelancerId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this proposal' });
        }

        if (proposal.clientCounterAmount == null) {
            return res.status(400).json({ message: 'No counter offer exists to accept' });
        }

        // Accept the counter offer and optionally update the final bid amount
        proposal.status = 'accepted';
        proposal.bidAmount = proposal.clientCounterAmount;

        const updated = await proposal.save();

        const project = await Project.findById(proposal.projectId);
        if (project) {
            project.status = 'in_progress';
            project.assignedFreelancer = proposal.freelancerId;
            project.finalBudget = proposal.bidAmount;
            await project.save();
        }

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Freelancer reject a counter offer
// @route   PATCH /api/proposals/:id/freelancer/reject
// @access  Private (Freelancer - owner of proposal only)
export const freelancerRejectCounter = async (req, res) => {
    try {
        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: 'Proposal not found' });
        }

        if (proposal.freelancerId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this proposal' });
        }

        // Reject the proposal
        proposal.status = 'rejected';
        const updated = await proposal.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

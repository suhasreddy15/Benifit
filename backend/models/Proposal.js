import mongoose from 'mongoose';

const proposalSchema = new mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Project'
    },
    freelancerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    bidAmount: {
        type: Number,
        required: true
    },
    proposalText: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    },
    clientCounterAmount: {
        type: Number
    },
    clientMessage: {
        type: String
    }
}, {
    timestamps: true
});

const Proposal = mongoose.model('Proposal', proposalSchema);
export default Proposal;

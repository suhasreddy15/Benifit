import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    budget: {
        type: Number,
        required: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    requiredSkills: [{
        type: String
    }],
    assignedFreelancer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    finalBudget: {
        type: Number
    },
    status: {
        type: String,
        enum: ['open', 'in_progress', 'completed', 'cancelled'],
        default: 'open'
    },
    updates: [{
        text: String,
        image: String,
        date: {
            type: Date,
            default: Date.now
        },
        postedBy: {
            type: String,
            enum: ['client', 'freelancer']
        }
    }]
}, {
    timestamps: true
});

const Project = mongoose.model('Project', projectSchema);
export default Project;

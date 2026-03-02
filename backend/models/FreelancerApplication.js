import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    skill: [{
        type: String,
        required: true
    }],
    experience: {
        type: String,
        required: true
    },
    portfolio: {
        type: String
    }, // Cloudinary URL or just simple string URL
    resume: {
        type: String, // Path to the uploaded resume
        required: true
    },
    photo: {
        type: String // Path to uploaded passport size photo
    },
    bio: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});

const FreelancerApplication = mongoose.model('FreelancerApplication', applicationSchema);
export default FreelancerApplication;

import User from '../models/User.js';
import Project from '../models/Project.js';
import FreelancerApplication from '../models/FreelancerApplication.js';
import bcrypt from 'bcryptjs';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all projects
// @route   GET /api/admin/projects
// @access  Private/Admin
export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find({}).populate('clientId', 'name email');
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all freelancer applications
// @route   GET /api/admin/applications
// @access  Private/Admin
export const getApplications = async (req, res) => {
    try {
        const applications = await FreelancerApplication.find({}).sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve freelancer application
// @route   PUT /api/admin/approve/:id
// @access  Private/Admin
export const approveFreelancer = async (req, res) => {
    try {
        const application = await FreelancerApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.status !== 'pending') {
            // Make this endpoint idempotent: if it's not pending anymore,
            // just return a success response describing the current state
            return res.json({
                message: `Application already ${application.status}`,
                status: application.status
            });
        }

        // If a user with this email already exists, just mark the application as approved
        // and return the existing user instead of creating a duplicate (unique email index).
        const existingUser = await User.findOne({ email: application.email });

        if (existingUser) {
            application.status = 'approved';
            await application.save();

            // Upgrade role to freelancer if they are a client
            if (existingUser.role !== 'freelancer' && existingUser.role !== 'admin') {
                existingUser.role = 'freelancer';
                await existingUser.save();
            }

            return res.json({
                message: 'Freelancer application approved. Existing user account found for this email.',
                user: {
                    id: existingUser._id,
                    name: existingUser.name,
                    email: existingUser.email,
                    role: existingUser.role
                },
                fromExistingUser: true
            });
        }

        // 1. Mark as approved
        application.status = 'approved';
        await application.save();

        // 2. Convert to User (auto-generate password for now, or you'd send an email to set it)
        const tempPassword = Math.random().toString(36).slice(-8); // generic 8 char password

        const newUser = await User.create({
            name: application.name,
            email: application.email,
            password: tempPassword,
            role: 'freelancer'
        });

        res.json({
            message: 'Freelancer Approved & Created as User',
            temporaryPassword: tempPassword,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Reject freelancer application
// @route   PUT /api/admin/reject/:id
// @access  Private/Admin
export const rejectFreelancer = async (req, res) => {
    try {
        const application = await FreelancerApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        application.status = 'rejected';
        await application.save();

        res.json({ message: 'Freelancer Application Rejected', application });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get platform statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getPlatformStats = async (req, res) => {
    try {
        const clientCount = await User.countDocuments({ role: 'client' });
        const freelancerCount = await User.countDocuments({ role: 'freelancer' });
        const pendingApps = await FreelancerApplication.countDocuments({ status: 'pending' });
        const totalProjects = await Project.countDocuments({});

        res.json({
            users: { clients: clientCount, freelancers: freelancerCount },
            projects: totalProjects,
            pendingApplications: pendingApps
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Change admin password
// @route   PUT /api/admin/change-password
// @access  Private/Admin
export const changeAdminPassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Validation
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Please provide current and new passwords' });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ message: 'New password must be at least 8 characters long' });
        }

        const adminUser = await User.findById(req.user._id);

        if (!adminUser) {
            return res.status(404).json({ message: 'Admin user not found' });
        }

        // Verity current password using model method which uses bcrypt.compare internally
        const isMatch = await adminUser.matchPassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid current password' });
        }

        // Set the new password - mongoose pre-save hook will hash it automatically
        adminUser.password = newPassword;
        await adminUser.save();

        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

import express from 'express';
import multer from 'multer';
import path from 'path';
import FreelancerApplication from '../models/FreelancerApplication.js';
import { protect, freelancer } from '../middleware/authMiddleware.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /pdf|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only PDFs and Word documents are allowed for resumes.'));
        }
    }
});

const uploadPhoto = multer({
    storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /jpeg|jpg|png|webp/;
        const encType = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (encType && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only images (JPEG/JPG/PNG/WEBP) are allowed for photos.'));
        }
    }
});

// @desc    Submit a freelancer application
// @route   POST /api/freelancer/apply
// @access  Public
router.post('/apply', upload.single('resume'), async (req, res) => {
    try {
        const { name, email, skill, experience, portfolio, bio } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: 'Resume file is required' });
        }

        const applicationExists = await FreelancerApplication.findOne({ email });

        if (applicationExists) {
            if (applicationExists.status === 'pending') {
                return res.status(400).json({ message: 'Application is already pending approval' });
            }
            return res.status(400).json({ message: 'You have already applied' });
        }

        const application = await FreelancerApplication.create({
            name,
            email,
            skill: Array.isArray(skill) ? skill : skill.split(','),
            experience,
            portfolio,
            bio,
            resume: `/${req.file.path.replace(/\\/g, '/')}`
        });

        res.status(201).json({ message: 'Application submitted successfully', application });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all approved freelancers (Talent)
// @route   GET /api/freelancer
// @access  Public
router.get('/', async (req, res) => {
    try {
        const approvedFreelancers = await FreelancerApplication.find({ status: 'approved' }).sort({ createdAt: -1 });
        res.json(approvedFreelancers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get current freelancer profile
// @route   GET /api/freelancer/me
// @access  Private (Freelancer)
router.get('/me', protect, freelancer, async (req, res) => {
    try {
        const profile = await FreelancerApplication.findOne({ email: req.user.email });
        if (profile) {
            res.json(profile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Update current freelancer profile
// @route   PUT /api/freelancer/me
// @access  Private (Freelancer)
router.put('/me', protect, freelancer, async (req, res) => {
    try {
        const { name, skill, experience, portfolio, bio } = req.body;
        const profile = await FreelancerApplication.findOne({ email: req.user.email });

        if (profile) {
            profile.name = name || profile.name;
            profile.skill = skill ? (Array.isArray(skill) ? skill : skill.split(',')) : profile.skill;
            profile.experience = experience || profile.experience;
            profile.portfolio = portfolio || profile.portfolio;
            profile.bio = bio || profile.bio;

            const updatedProfile = await profile.save();
            res.json(updatedProfile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Upload profile photo
// @route   POST /api/freelancer/me/photo
// @access  Private (Freelancer)
router.post('/me/photo', protect, freelancer, uploadPhoto.single('photo'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Photo file is required' });
        }

        const profile = await FreelancerApplication.findOne({ email: req.user.email });

        if (profile) {
            profile.photo = `/${req.file.path.replace(/\\/g, '/')}`;
            const updatedProfile = await profile.save();
            res.json(updatedProfile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

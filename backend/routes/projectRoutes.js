import express from 'express';
import {
    createProject,
    getProjects,
    getProjectById,
    deleteProject,
    getMyActiveProjects,
    markProjectComplete,
    addProjectUpdate
} from '../controllers/projectController.js';
import { protect, client } from '../middleware/authMiddleware.js';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const router = express.Router();

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /jpeg|jpg|png|webp|pdf|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only images, PDFs, and Word documents are allowed for updates.'));
        }
    }
});

router.route('/')
    .get(getProjects)
    .post(protect, client, createProject);

router.get('/my-active', protect, getMyActiveProjects);
router.patch('/:id/complete', protect, client, markProjectComplete);
router.post('/:id/updates', protect, upload.single('image'), addProjectUpdate);

router.route('/:id')
    .get(getProjectById)
    .delete(protect, client, deleteProject);

export default router;

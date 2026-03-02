import Project from '../models/Project.js';

// @desc    Create a project
// @route   POST /api/projects
// @access  Private (Client only)
export const createProject = async (req, res) => {
    try {
        const { title, description, budget, requiredSkills } = req.body;

        const project = new Project({
            title,
            description,
            budget,
            requiredSkills,
            clientId: req.user._id, // Add client ID from protected route
        });

        const createdProject = await project.save();
        res.status(201).json(createdProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch all projects
// @route   GET /api/projects
// @access  Public
export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({}).populate('clientId', 'name email');
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single project
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id).populate('clientId', 'name email');

        if (project) {
            res.json(project);
        } else {
            res.status(404).json({ message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private (Client only - owner)
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (project) {
            // Check if user is the owner of the project
            if (project.clientId.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to delete this project' });
            }

            await project.deleteOne();
            res.json({ message: 'Project removed' });
        } else {
            res.status(404).json({ message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch active projects for the logged in user (Client or Freelancer)
// @route   GET /api/projects/my-active
// @access  Private
export const getMyActiveProjects = async (req, res) => {
    try {
        let projects = [];
        if (req.user.role === 'client') {
            projects = await Project.find({
                clientId: req.user._id,
                status: { $in: ['in_progress', 'completed'] }
            }).populate('assignedFreelancer', 'name email').sort({ updatedAt: -1 });
        } else if (req.user.role === 'freelancer') {
            projects = await Project.find({
                assignedFreelancer: req.user._id,
                status: { $in: ['in_progress', 'completed'] }
            }).populate('clientId', 'name email').sort({ updatedAt: -1 });
        }
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark project as complete
// @route   PATCH /api/projects/:id/complete
// @access  Private (Client only - owner)
export const markProjectComplete = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        if (project.clientId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this project' });
        }

        project.status = 'completed';
        const updated = await project.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a tracking update to a project
// @route   POST /api/projects/:id/updates
// @access  Private (Client or assigned Freelancer)
export const addProjectUpdate = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: 'Update text is required' });
        }

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Verify authorization
        let postedBy = '';
        if (project.clientId.toString() === req.user._id.toString()) {
            postedBy = 'client';
        } else if (project.assignedFreelancer && project.assignedFreelancer.toString() === req.user._id.toString()) {
            postedBy = 'freelancer';
        } else {
            return res.status(401).json({ message: 'Not authorized to add updates to this project' });
        }

        let imagePath = '';
        if (req.file) {
            imagePath = `/${req.file.path.replace(/\\/g, '/')}`;
        }

        project.updates.push({
            text,
            image: imagePath,
            postedBy
        });

        const updated = await project.save();
        res.status(201).json(updated.updates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

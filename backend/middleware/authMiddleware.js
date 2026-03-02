import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

const client = (req, res, next) => {
    if (req.user && req.user.role === 'client') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized, clients only' });
    }
};

const freelancer = (req, res, next) => {
    if (req.user && req.user.role === 'freelancer') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized, freelancers only' });
    }
};

export { protect, admin, client, freelancer };

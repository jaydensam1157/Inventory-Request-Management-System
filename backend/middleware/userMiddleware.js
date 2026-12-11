const {roles} = require('../config/roles');
const validateUser = (req, res, next) => {
    const { username, email, password, role } = req.body ?? {};

    if(!username || !email || !password || !role) {
        return res.status(400).json({ message: 'All fields are required' });
    }   

    if (roles && !roles.includes(role)) {
        return res.status(403).json({ message: 'Invalid role' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
    }
    next();
};

module.exports = validateUser;


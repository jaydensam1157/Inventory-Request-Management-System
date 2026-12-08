import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import User from "../models/User.js";

const scrypt = promisify(scryptCallback);

export const registerUser = async (req, res) => {
    const { username, email, password, role } = req.body ?? {};
    if (![username, email, password, role].every(value => typeof value === 'string' && value.trim())) {
        return res.status(400).json({ message: 'Username, email, password, and role are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }

        const salt = randomBytes(16);
        const passwordHash = await scrypt(password, salt, 64);

        const newUser = await User.create({
            username: username.trim(),
            email: normalizedEmail,
            role: role.trim().toLowerCase(),
            salt: salt.toString('hex'),
            passwordHash: passwordHash.toString('hex')
        });

        return res.status(201).json({
            message: 'Registration successful',
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        console.error('Register error:', error);
        return res.status(500).json({ 
            message: 'Unable to register user', 
            error: error.message 
        });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const user = await User.findOne({ email: email.trim().toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const submittedHash = await scrypt(password, Buffer.from(user.salt, 'hex'), 64);
        const savedHash = Buffer.from(user.passwordHash, 'hex');

        if (!timingSafeEqual(submittedHash, savedHash)) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        return res.json({
            message: 'Login successful',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ message: 'Unable to log in' });
    }
};
module.exports = userController;
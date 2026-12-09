const jwt = require('jsonwebtoken');
const User = require('../../models/User');

const authMiddleware = async (req, res, next) => {
	const authorization = req.headers.authorization;

	if (!authorization) {
		return res.status(401).json({ message: 'Authorization header is required' });
	}

	const [scheme, token] = authorization.trim().split(/\s+/);
	if (scheme?.toLowerCase() !== 'bearer' || !token) {
		return res.status(401).json({ message: 'A valid Bearer token is required' });
	}

	try {
		const secret = process.env.JWT_SECRET;
		if (!secret) {
			return res.status(500).json({ message: 'Authentication is not configured' });
		}

		const decoded = jwt.verify(token, secret);
		const userId = decoded.id || decoded.userId || decoded._id;
		if (!userId) {
			return res.status(401).json({ message: 'Invalid authentication token' });
		}

		const user = await User.findById(userId);
		if (!user || user.isValid === false || user.isActive === false) {
			return res.status(401).json({ message: 'User is invalid or no longer exists' });
		}

		if (user.status != null) {
			const status = String(user.status).toLowerCase();
			if (!['active', 'valid', 'true'].includes(status)) {
				return res.status(403).json({ message: 'User account is not active' });
			}
		}

		req.user = user;
		return next();
	} catch (error) {
		if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
			return res.status(401).json({ message: 'Invalid or expired authentication token' });
		}
		return next(error);
	}
};

module.exports = authMiddleware;

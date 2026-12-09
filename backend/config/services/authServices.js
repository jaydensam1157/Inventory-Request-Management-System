const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function login(email, password, User) {
	if (!email || !password || !User) {
		console.log('Invalid email or password');
		throw new Error('Invalid credentials');
	}

	const user = await User.findOne({ email });
	if (!user || !(await bcrypt.compare(password, user.password))) {
		console.log('Invalid email or password');
		throw new Error('Invalid credentials');
	}

	const token = await new Promise((resolve, reject) => {
		jwt.sign(
			{ id: user._id },
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
			(error, signedToken) => error ? reject(error) : resolve(signedToken)
		);
	});

	console.log('Login successful');
	return {
		success: true,
		token,
		user: { id: user._id, email: user.email },
	};
}

module.exports = { login };

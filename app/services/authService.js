const { User } = require('../models/index');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authService = {

    register: async (userData) => {
    
    const { username, email, password, role } = userData;
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const userRole = role === 'admin' ? 'admin' : 'instructor';
    return await User.create({ username, email, password: hashedPassword, role: userRole });
},

    login: async (email, password) => {
    const user = await User.findOne({ where: { email } });
    if (!user) {
        throw new Error('Utilisateur non trouvé');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Mot de passe incorrect');
    }

    const token = jwt.sign(
        { userId: user.id, username: user.username, role: user.role},
        process.env.SECRET_KEY,
        { expiresIn: '24h' }
    );

    return { user, token };
    }
}

module.exports = authService;

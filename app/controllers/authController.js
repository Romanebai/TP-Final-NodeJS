const authService = require('../services/authService');

const authController = {

    registerUser: async (req, res) => {
        try {
            const user = await authService.register(req.body);
            res.status(201).json({ message: 'Utilisateur créé avec succès', user: { id: user.id, username: user.username, email: user.email, password: user.password, role: user.role } });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    },

    loginUser: async (req, res) => {
        try {
            const { email, password } = req.body;
            const { user, token } = await authService.login(email, password);
            res.status(200).json({ message: 'Connexion réussie', token, user: { id: user.id, username: user.username, role: user.role } });
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
};

module.exports = authController;

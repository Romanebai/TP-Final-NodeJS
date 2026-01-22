const userService = require('../services/userService')

const userController = {
    statsUsers: async(req,res) => {
         try {
        if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
        const stats = await userService.getStats();
        res.json(stats);
        } catch (err) {
        res.status(500).json({ error: err.message });
        }
    }
}

module.exports = userController;
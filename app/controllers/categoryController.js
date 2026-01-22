const categoryService = require('../services/categoryService');
const courseService = require('../services/courseService');

const categoryController = {
    getAllCategories: async (req,res) => {
        try {
            const category = await categoryService.getAll();
            res.json(category);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
  },

   getCategoryById: async (req, res) => {
    try {
      const category = await categoryService.getById(parseInt(req.params.id));
      res.json(category);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },


  createCategory: async (req, res) => {
    try {
      if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
      const newCategory = await categoryService.create(req.body);
      res.status(201).json(newCategory);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

   updateCategory: async (req, res) => {
        try {
          if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
            const category = await categoryService.update(req.params.id, req.body)
            res.json(category)
        } catch (error) {
            res.status(500).send(error.message)
        }
    },

    deleteCategory: async (req, res) => {
    try {
      if (req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied. Insufficient role.' });
            }
      const category = await categoryService.delete(parseInt(req.params.id));
      res.json(category);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

};

module.exports = categoryController;
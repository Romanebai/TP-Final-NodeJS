const { Course, Category } = require('../models/index');

const categoryService = {
    getAll: async() => {
        const category = await Category.findAll({
            include: [{
                model: Course,
                as: 'courses'
            }]
        });
        return category;
    },

     getById: async (id) => {
        const category = await Category.findByPk(id, {
            include: [{
                model: Course,
                as: 'courses'
            }]
        });
        return category;
    },

     create: async (data) => {
        const newCategory = await Category.create(data);
        return newCategory;
    },

     update: async (id, data) => {
        const category = await Category.update(data, {
            where: {
                id:id
            }
        });
        return category;
    },

    delete: async (id) => {
        const category = await Category.findByPk(id);

        if (!category) {
        throw new Error('Category not found');
        }
        
        await category.destroy();
        return { message: 'Category deleted successfully' };
  }
};

module.exports = categoryService;
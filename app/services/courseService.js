const { sequelize } = require('../../database');
const { Course, Category } = require('../models/index')
const { Op, fn, col, Sequelize, QueryTypes } = require('sequelize');

const courseService = {
    getAll: async() => {
        const courses = await Course.findAll({
            include: [{
                model: Category,
                as: 'category'
            }]
        });
        return courses;
    },

    getById: async (id) => {
        const course = await Course.findByPk(id, {
            include: [{
                model: Category,
                as: 'category'
            }]
        });
        return course;
    },

    getByLevel: async (level) => {
        const normalize = str => str.normalize("NFD").replace(/[\u0300]/g, "");

        const normalizedInput = normalize(level);

        const courses = await Course.findAll({
            where: Sequelize.where(
                fn('REPLACE', col('level'), 'é', 'e'),
                Op.eq,
                normalizedInput
            ),
            include: [{ model: Category, as: 'category' }]
        });

            return courses;
        },

    create: async (data) => {
        const newCourse = await Course.create(data);
        return newCourse;
    },

    update: async (id, data) => {
         await Course.update(data, {
            where: {
                id:id
            }
        });
        const updatedCourse = await Course.findByPk(id);
        return updatedCourse;
    },

     delete: async (id) => {
        const course = await Course.findByPk(id);

        if (!course) {
        throw new Error('Course not found');
        }
        
        await course.destroy();
        return { message: 'Course deleted successfully' };
  },

    search: async (keyword) => {
        if (!keyword) return [];

        return await Course.findAll({
        where: {
            [Op.or]: [
            { title: { [Op.like]: `%${keyword}%` } },
            { description: { [Op.like]: `%${keyword}%` } }
            ]
        }
        });
    },

    filter: async (minPrice, maxPrice) => {
        const where = {};
        if (minPrice) {
            where.price = { [Op.gte]: minPrice };
        }

        if (maxPrice) {
            where.price = 
            {...(where.price || {}),
            [Op.lte]: maxPrice
            };
        }
        return await Course.findAll({ where });
    },

    getStats: async () => {
        
        const totalCourses = await Course.count();
        const coursesByCategory = await Course.findAll({
            attributes: [
                [col('category.name'), 'categoryName'],
                [fn('COUNT', col('Course.id')), 'count']
            ],
            include: [
            {
                model: Category,
                as: 'category',
                attributes: []
            }
            ],
            group: ['category.id', 'category.name'],
            raw: true
        });

        return {
            totalCourses,
            coursesByCategory
        };
    }
};

module.exports = courseService;
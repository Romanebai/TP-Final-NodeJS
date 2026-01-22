const { body, param } = require('express-validator');
const Category = require('../models/Category')

const courseValidator = [
    body('title')
        .notEmpty().withMessage('Title is required.')
        .isLength({min:3}).withMessage('Title need atleast 3 characters.'),

    body('description')
        .notEmpty().withMessage('Description is required.')
        .isLength({min:10}).withMessage('Description need atleast 10 characters.'),

    body('duration')
        .isInt({ min: 1 }).withMessage('Duration must be a positive number.'),

    body('level')
        .isIn(['débutant', 'intermédiaire', 'avancé'])
        .withMessage('Invalid level.'),

    body('price')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number.'),

    body('instructor')
        .notEmpty().withMessage('Instructor name is required.'),

    body('categoryId')
        .notEmpty().withMessage('Category is required.')
        .isInt().withMessage('CategoryId must be an integer.')
        .custom(async value => {
        const category = await Category.findByPk(value);
        if (!category) {
            return Promise.reject('This category does not exist.');
        }
    })
]

module.exports = courseValidator;
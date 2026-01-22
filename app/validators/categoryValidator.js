const { body, param } = require('express-validator');

const categoryValidator = [
    body('name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3 }).withMessage('Name need at least 3 characters.'),

    body('description').optional()
];

module.exports = categoryValidator;
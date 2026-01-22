const { body, param } = require('express-validator');

const userValidator = [
    body('username')
    .notEmpty().withMessage('Username is required.')
    .isLength({ min: 3 }).withMessage('Username need at least 3 characters.'),

  body('email')
    .isEmail().withMessage('Invalid email.'),

  body('password')
    .isLength({ min: 6 }).withMessage('Password need at least 6 characters.'),

  body('role')
    .isIn(['instructor', 'admin'])
    .withMessage('Role need to be instructor or admin.')
];

module.exports = userValidator;
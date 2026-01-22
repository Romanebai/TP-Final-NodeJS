const { body } = require('express-validator');

const authValidator = [
    body('email').isEmail().withMessage('Veuillez fournir un email valide'),
    body('password').notEmpty().withMessage('Le mot de passe est obligatoire'),
];

module.exports = authValidator;

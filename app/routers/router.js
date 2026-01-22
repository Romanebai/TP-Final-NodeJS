const express = require('express');
const categoryController = require('../controllers/categoryController.js');
const courseController = require('../controllers/courseController.js');
const userController = require('../controllers/userController.js');
const authController = require('../controllers/authController.js')

const courseValidator = require('../validators/courseValidator.js')
const categoryValidator = require('../validators/categoryValidator.js')
const userValidator = require('../validators/userValidator.js')
const authValidator = require('../validators/authValidator.js')
const validate = require('../validators/validate.js')

const authMiddleware = require('../middleware/authMiddleware.js')


const router = express.Router();

//AUTHENTIFICATION
router.post('/auth/login', authValidator, validate, authController.loginUser);
router.post('/auth/register', userValidator, validate, authController.registerUser);

//COURSES
router.get('/courses/filter', courseController.filterByPrice); //Filtrer par prix
router.get('/courses/search', courseController.searchCourse); //Par mot clé (titre, description)

router.get('/courses', courseController.getAllCourses); //PUBLIC
router.get('/courses/:id', courseController.getCourseById);//PUBLIC
router.get('/courses/level/:level', courseController.getCourseByLevel);//PUBLIC
router.post('/courses', authMiddleware, courseValidator, validate,courseController.createCourse);//INSTRUCTOR OU ADMIN
router.put('/courses/:id', authMiddleware, courseValidator, validate, courseController.updateCourse);//INSTRUCTOR OU ADMIN
router.delete('/courses/:id', authMiddleware, courseController.deleteCourse);//ADMIN


//CATEGORIES
router.get('/categories', categoryController.getAllCategories);//PUBLIC
router.get('/categories/:id', categoryController.getCategoryById);//PUBLIC

//ADMIN UNIQUEMENT
router.put('/categories/:id', authMiddleware, categoryValidator, validate, categoryController.updateCategory);//INSTRUCTOR OU ADMIN
router.post('/categories', authMiddleware, categoryValidator, validate, categoryController.createCategory);//ADMIN
router.delete('/categories/:id', authMiddleware, categoryController.deleteCategory);//ADMIN

//STATS
router.get('/stats/courses', authMiddleware, courseController.statsCourses);//Nb cours par catégorie (admin only)
router.get('/stats/users', authMiddleware, userController.statsUsers);//Nb utilisateur par rôle (admin )

module.exports = router;





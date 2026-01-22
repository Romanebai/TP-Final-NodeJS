const User = require('./User');
const Course = require('./Course');
const Category = require ('./Category');


Category.hasMany(Course, {
    as: 'courses',
    foreignKey: 'categoryId'
})

Course.belongsTo(Category, {
    as: 'category',
    foreignKey: 'categoryId'
})

Course.belongsTo(User, {
    as: 'instructorUser',
    foreignKey: 'userId'
})

User.hasMany(Course, {
    as: 'courses',
    foreignKey: 'userId'
})



module.exports = { User, Course, Category }
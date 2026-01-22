const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../../database');

class Course extends Model {}

Course.init(
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        duration: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        level: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull:false
        },
        published: {
            type: DataTypes.BOOLEAN,
            default:false
        },
        instructor: {
            type: DataTypes.STRING,
            allowNull: false
        },
    },
    {
        sequelize,
        tableName: 'courses',
        timestamps: true
    }
);

module.exports = Course;
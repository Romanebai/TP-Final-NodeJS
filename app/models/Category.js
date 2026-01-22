const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../../database');

class Category extends Model {}

Category.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    },
    {
        sequelize,
        tableName: 'categories',
        timestamps: true
    }
);

module.exports = Category; 
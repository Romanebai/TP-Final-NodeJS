const { Model,  DataTypes } = require('sequelize');
const { sequelize } = require('../../database');

class User extends Model {}

User.init(
    {
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        email: {
            validate: {
                isEmail: true,
            },
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: DataTypes.STRING
    },
    {
        sequelize,
        tableName: 'users',
        timestamps: true
    }
);

module.exports = User; 
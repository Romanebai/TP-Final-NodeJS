const { QueryTypes, Op } = require('sequelize');
const { sequelize } = require('../../database');


const userService = {
 getStats: async () => {
      const totalUsers = await sequelize.query(
      `SELECT COUNT(*) as total FROM users`,
      { type: QueryTypes.SELECT }
    );

    const userByRole = await sequelize.query(
      `
      SELECT role, COUNT(*) as count
      FROM users
      GROUP BY role
      ORDER BY count DESC
      `,
    { type: QueryTypes.SELECT }
    );

    return {
      totalUsers: totalUsers[0].total,
      userByRole
    };
  }
}

module.exports = userService;
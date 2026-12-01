module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(
      `
      CREATE TABLE IF NOT EXISTS hotels(
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(250) NOT NULL,
      address VARCHAR(250) NOT NULL,
      location VARCHAR(250) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
      `,
    );
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS hotels;
      `);
  },
};

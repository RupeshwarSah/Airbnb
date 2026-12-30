import type { QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    ALTER TABLE hotels
    ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL;
  `);
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    ALTER TABLE hotels
    DROP COLUMN deleted_at;
  `);
}

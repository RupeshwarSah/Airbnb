import type { QueryInterface } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    ALTER TABLE hotels
    ADD COLUMN rating DECIMAL(2,1) DEFAULT NULL,
    ADD COLUMN rating_count INT UNSIGNED NOT NULL DEFAULT 0;
  `);
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    ALTER TABLE hotels
    DROP COLUMN rating,
    DROP COLUMN rating_count;
  `);
}

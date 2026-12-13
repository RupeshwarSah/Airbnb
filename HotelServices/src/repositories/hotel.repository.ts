import { logger } from "../config/logger.config.js";
import { Hotel } from "../db/models/hotel.js";
import { createHotelDTO } from "../dtos/hotel.dto.js";
import { NotFoundError } from "../utils/errors/app.error.js";

export async function createHotel(hotelData: createHotelDTO) {
  const hotel = await Hotel.create(hotelData);
  return hotel;
}

export async function getHotelById(id: number) {
  try {
    const hotel = await Hotel.findByPk(id);
    return hotel;
  } catch (error) {
    logger.error(`Failed to retrieve hotel with id ${id}`, { error });
    throw error;
  }
}
